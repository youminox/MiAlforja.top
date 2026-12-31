"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  compact?: boolean;
  isSingleProduct?: boolean;
}

export default function AmazonLiveComparisonBlock({
  products,
  compact = false,
  isSingleProduct = false,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByIndex, setLiveByIndex] = useState<Record<number, AmazonLiveProduct | null>>({});
  const [altsByIndex, setAltsByIndex] = useState<Record<number, AmazonLiveProduct[]>>({});
  const [variationsByIndex, setVariationsByIndex] = useState<
    Record<number, AmazonLiveVariation[]>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const requestFingerprint = useMemo(
    () =>
      products
        .map((p) => `${p.asinES || ""}|${p.queryES || ""}`)
        .join("||"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setLiveByIndex({});
      setAltsByIndex({});
      setVariationsByIndex({});
      return;
    }

    let cancelled = false;

    const asins = products
      .map((p) => p.asinES?.trim().toUpperCase())
      .filter((a): a is string => Boolean(a));
    const searchQueries = products
      .filter((p) => !p.asinES && Boolean(p.queryES))
      .map((p) => p.queryES.trim());
    const primaryAsin = products[0]?.asinES?.trim().toUpperCase() || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: primaryAsin,
      country: "ES",
    }).then(async (bundle) => {
      if (cancelled || !bundle.live) return;

      const nextLive: Record<number, AmazonLiveProduct | null> = {};
      const nextAlts: Record<number, AmazonLiveProduct[]> = {};
      const nextVars: Record<number, AmazonLiveVariation[]> = {};

      products.forEach((prod, idx) => {
        const asinKey = prod.asinES?.trim().toUpperCase();
        const searchList = bundle.searches[prod.queryES.trim()] || [];
        const matched =
          (asinKey ? bundle.items[asinKey] : null) ||
          searchList[0] ||
          null;

        nextLive[idx] = matched;
        const alternatives = searchList.filter(
          (item) => item.in_stock && item.asin !== matched?.asin
        );
        if (alternatives.length > 0) {
          nextAlts[idx] = alternatives.slice(0, 3);
        }
      });

      if (bundle.variations.length > 1) {
        nextVars[0] = bundle.variations;
      }

      if (!cancelled) {
        setLiveByIndex(nextLive);
        setAltsByIndex(nextAlts);
        if (Object.keys(nextVars).length > 0) {
          setVariationsByIndex(nextVars);
        }
      }

      // If primary product resolved an ASIN via search and had no variations yet, load GetVariations once
      const resolvedPrimaryAsin = nextLive[0]?.asin;
      if (
        !cancelled &&
        !primaryAsin &&
        resolvedPrimaryAsin &&
        bundle.variations.length === 0
      ) {
        const vRes = await fetchAmazonVariations(resolvedPrimaryAsin);
        if (!cancelled && vRes.variations.length > 1) {
          setVariationsByIndex((prev) => ({ ...prev, 0: vRes.variations }));
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, requestFingerprint, products]);

  const anyLivePriceEs = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(liveByIndex).some((item) => Boolean(item?.price_display));
  }, [region, liveByIndex]);

  const anyLiveImageEs = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(liveByIndex).some((item) =>
      Boolean(item?.image_medium_url || item?.image_large_url)
    );
  }, [region, liveByIndex]);

  const latestFetchedAt = useMemo(() => {
    if (!anyLivePriceEs) return "";
    const firstItem = Object.values(liveByIndex).find((item) => Boolean(item?.fetched_at));
    return formatAmazonFetchedAt(firstItem?.fetched_at);
  }, [anyLivePriceEs, liveByIndex]);

  if (!products || products.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* View Switcher (Tarjetas / Tabla Comparativa) + Live Region Pill */}
      {products.length >= 2 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#100d0c]/12 bg-white/80 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
              {isSingleProduct
                ? `${products.length} opciones comparadas`
                : `${products.length} modelos analizados`}
            </span>
            {anyLivePriceEs && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Amazon.es en vivo
              </span>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Modo de visualización de productos"
            className="inline-flex rounded-full border border-[#100d0c]/15 bg-[#ece0d8]/75 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        </div>
      )}

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {products.map((prod, idx) => (
            <AmazonProductCard
              key={prod.name}
              product={prod}
              rankIndex={compact ? undefined : idx}
              compact={compact}
              region={region}
              liveItem={liveByIndex[idx] ?? null}
              alternatives={altsByIndex[idx]}
              variations={variationsByIndex[idx]}
              disableAutoFetch
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-[#100d0c] text-[#ece0d8]">
                <tr>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Modelo
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Ideal para
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Capacidad / Fijación
                  </th>
                  {anyLivePriceEs && (
                    <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                      Amazon.es
                    </th>
                  )}
                  <th className="px-4 py-3.5 text-right font-mono text-xs font-bold uppercase">
                    Oferta
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {products.map((prod, idx) => {
                  const liveItem = region === "ES" ? liveByIndex[idx] : null;
                  const isLiveEs = Boolean(liveItem);
                  const liveImg = liveItem?.image_medium_url || liveItem?.image_large_url;

                  return (
                    <tr key={prod.name} className="align-middle hover:bg-[#faf6f3]">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {anyLiveImageEs && liveImg && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                              <img
                                src={liveImg}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[11px] font-bold text-[#c8101a]">
                                #{idx + 1}
                              </span>
                              {prod.badge && (
                                <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                                  {prod.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 font-black text-[#100d0c]">{prod.name}</p>
                          </div>
                        </div>
                      </td>

                      <td className="max-w-[210px] px-4 py-4 text-xs leading-relaxed text-[#100d0c]/80">
                        {prod.bestFor}
                      </td>

                      <td className="max-w-[220px] px-4 py-4 text-xs text-[#100d0c]/85">
                        <div className="space-y-1">
                          {prod.capacitySpec && (
                            <p>
                              <strong>Vol.:</strong> {prod.capacitySpec}
                            </p>
                          )}
                          {prod.mountSpec && (
                            <p className="text-[#100d0c]/70">{prod.mountSpec}</p>
                          )}
                          {prod.waterproofSpec && (
                            <p className="text-[#0a2a9c]">{prod.waterproofSpec}</p>
                          )}
                        </div>
                      </td>

                      {anyLivePriceEs && (
                        <td className="px-4 py-4">
                          {liveItem?.price_display ? (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-baseline gap-1.5">
                                <span className="font-mono text-base font-black text-[#100d0c]">
                                  {liveItem.price_display}
                                </span>
                                {liveItem.list_price_display &&
                                  liveItem.list_price_display !==
                                    liveItem.price_display && (
                                    <span className="font-mono text-[11px] text-[#100d0c]/45 line-through">
                                      {liveItem.list_price_display}
                                    </span>
                                  )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {typeof liveItem.savings_percentage === "number" &&
                                  liveItem.savings_percentage > 0 && (
                                    <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                      -{liveItem.savings_percentage}%
                                    </span>
                                  )}
                                {liveItem.is_out_of_stock ? (
                                  <span className="font-mono text-[10px] font-bold text-amber-800">
                                    Sin stock
                                  </span>
                                ) : liveItem.in_stock ? (
                                  <span className="font-mono text-[10px] font-bold text-emerald-700">
                                    ✓ En stock
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          ) : (
                            <span className="font-mono text-xs text-[#100d0c]/55">
                              Consultar en Amazon
                            </span>
                          )}
                        </td>
                      )}

                      <td className="px-4 py-4 text-right">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={prod.asinES}
                          asinUS={prod.asinUS}
                          directUrl={liveItem?.detail_page_url}
                          live={isLiveEs}
                          priceDisplay={liveItem?.price_display}
                          savingsPercentage={liveItem?.savings_percentage}
                          isOutOfStock={Boolean(liveItem?.is_out_of_stock)}
                          label="Ver"
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-all hover:bg-[#a90c15]"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {anyLivePriceEs && latestFetchedAt && (
            <p className="text-xs text-[#100d0c]/60">
              Precios y disponibilidad de Amazon.es actualizados el {latestFetchedAt}. Los
              precios pueden variar en Amazon.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
