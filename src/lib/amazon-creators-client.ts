"use client";

import { AMAZON_TAG_ES, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_SEARCH_QUERIES_PER_CALL = 6;
const MAX_ASINS_PER_CALL = 10;
const LIVE_CACHE_TTL_MS = 5 * 60 * 1000;
const EMPTY_CACHE_TTL_MS = 2 * 60 * 1000;

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonRegion;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  live: boolean;
  country: AmazonRegion;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResult>>();
const inflightBundles = new Map<string, Promise<AmazonBundleResult>>();

const searchCache = new Map<string, CacheEntry<AmazonLiveProduct[]>>();
const inflightSearches = new Map<string, Promise<AmazonLiveProduct[]>>();

const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inflightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

function emptyBundle(country: AmazonRegion): AmazonBundleResult {
  return {
    live: false,
    country,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };
}

function buildBundleCacheKey(
  country: AmazonRegion,
  partnerTag: string,
  asins: string[],
  searchQueries: string[],
  variationAsin: string
): string {
  return JSON.stringify({
    c: country,
    t: partnerTag,
    a: [...asins].sort(),
    q: [...searchQueries].sort(),
    v: variationAsin,
  });
}

async function postBundleChunk(payload: {
  country: "ES";
  partner_tag: string;
  asins?: string[];
  search_queries?: string[];
  variation_asin?: string;
}): Promise<Partial<AmazonBundleResult> & { ok?: boolean }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "bundle",
        ...payload,
      }),
      signal: controller.signal,
    });
    if (!res.ok) return { ok: false, live: false };
    const data = await res.json().catch(() => null);
    if (!data || typeof data !== "object") return { ok: false, live: false };
    return data as Partial<AmazonBundleResult> & { ok?: boolean };
  } catch {
    return { ok: false, live: false };
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country: AmazonRegion = req.country === "US" ? "US" : "ES";

  // Strict Hybrid Mode: Creators API live data is exclusively queried for ES
  if (country !== "ES") {
    return emptyBundle(country);
  }

  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVariationAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  if (
    cleanAsins.length === 0 &&
    cleanQueries.length === 0 &&
    !cleanVariationAsin
  ) {
    return emptyBundle(country);
  }

  const cacheKey = buildBundleCacheKey(
    country,
    partnerTag,
    cleanAsins,
    cleanQueries,
    cleanVariationAsin
  );

  const now = Date.now();
  const cached = bundleCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const inflight = inflightBundles.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const promise = (async (): Promise<AmazonBundleResult> => {
    const asinChunks = cleanAsins.length > 0 ? chunkArray(cleanAsins, MAX_ASINS_PER_CALL) : [[]];
    const queryChunks =
      cleanQueries.length > 0
        ? chunkArray(cleanQueries, MAX_SEARCH_QUERIES_PER_CALL)
        : [[]];

    const totalCalls = Math.max(asinChunks.length, queryChunks.length, 1);
    const merged: AmazonBundleResult = emptyBundle("ES");

    const tasks = Array.from({ length: totalCalls }, (_, idx) => {
      const chunkAsins = asinChunks[idx] || [];
      const chunkQueries = queryChunks[idx] || [];
      const varAsin = idx === 0 ? cleanVariationAsin : "";

      return postBundleChunk({
        country: "ES",
        partner_tag: partnerTag,
        ...(chunkAsins.length > 0 ? { asins: chunkAsins } : {}),
        ...(chunkQueries.length > 0 ? { search_queries: chunkQueries } : {}),
        ...(varAsin ? { variation_asin: varAsin } : {}),
      });
    });

    const responses = await Promise.all(tasks);
    for (const res of responses) {
      if (res.items && typeof res.items === "object") {
        Object.assign(merged.items, res.items);
      }
      if (res.searches && typeof res.searches === "object") {
        Object.assign(merged.searches, res.searches);
      }
      if (Array.isArray(res.dimensions) && res.dimensions.length > 0) {
        merged.dimensions = res.dimensions;
      }
      if (Array.isArray(res.variations) && res.variations.length > 0) {
        merged.variations = res.variations;
      }
      if (res.live) {
        merged.live = true;
      }
      if (!merged.reason && res.reason) {
        merged.reason = res.reason;
      }
    }

    const hasAnyData =
      Object.keys(merged.items).length > 0 ||
      Object.values(merged.searches).some((arr) => arr.length > 0) ||
      merged.variations.length > 0;
    merged.live = hasAnyData;

    bundleCache.set(cacheKey, {
      value: merged,
      expiresAt: Date.now() + (hasAnyData ? LIVE_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS),
    });
    return merged;
  })().finally(() => {
    inflightBundles.delete(cacheKey);
  });

  inflightBundles.set(cacheKey, promise);
  return promise;
}

export async function fetchAmazonSearchAlternatives(
  keywords: string,
  limit = 3,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonLiveProduct[]> {
  const clean = keywords.trim();
  if (!clean) return [];

  const key = `ES:${partnerTag}:${limit}:${clean.toLowerCase()}`;
  const now = Date.now();
  const cached = searchCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const inflight = inflightSearches.get(key);
  if (inflight) return inflight;

  const promise = (async (): Promise<AmazonLiveProduct[]> => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "search",
          country: "ES",
          partner_tag: partnerTag,
          keywords: clean,
          limit,
        }),
        signal: controller.signal,
      });
      if (!res.ok) return [];
      const data = await res.json().catch(() => null);
      const results = Array.isArray(data?.results)
        ? (data.results as AmazonLiveProduct[])
        : [];
      searchCache.set(key, {
        value: results,
        expiresAt:
          Date.now() + (results.length > 0 ? LIVE_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS),
      });
      return results;
    } catch {
      return [];
    } finally {
      clearTimeout(timeout);
    }
  })().finally(() => {
    inflightSearches.delete(key);
  });

  inflightSearches.set(key, promise);
  return promise;
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const cleanAsin = asin.trim().toUpperCase();
  if (!ASIN_RE.test(cleanAsin)) {
    return { dimensions: [], variations: [] };
  }

  const key = `ES:${partnerTag}:${cleanAsin}`;
  const now = Date.now();
  const cached = variationsCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const inflight = inflightVariations.get(key);
  if (inflight) return inflight;

  const promise = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          asin: cleanAsin,
        }),
        signal: controller.signal,
      });
      if (!res.ok) return { dimensions: [], variations: [] };
      const data = await res.json().catch(() => null);
      const result = {
        dimensions: Array.isArray(data?.dimensions) ? (data.dimensions as string[]) : [],
        variations: Array.isArray(data?.variations)
          ? (data.variations as AmazonLiveVariation[])
          : [],
      };
      variationsCache.set(key, {
        value: result,
        expiresAt:
          Date.now() +
          (result.variations.length > 0 ? LIVE_CACHE_TTL_MS : EMPTY_CACHE_TTL_MS),
      });
      return result;
    } catch {
      return { dimensions: [], variations: [] };
    } finally {
      clearTimeout(timeout);
    }
  })().finally(() => {
    inflightVariations.delete(key);
  });

  inflightVariations.set(key, promise);
  return promise;
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return "";
  }
}
