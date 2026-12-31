"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearchAlternatives,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rankIndex?: number;
  compact?: boolean;
  region?: AmazonRegion;
  liveItem?: AmazonLiveProduct | null;
  alternatives?: AmazonLiveProduct[];
  variations?: AmazonLiveVariation[];
  /** When rendered inside AmazonLiveComparisonBlock, parent handles batched fetching */
  disableAutoFetch?: boolean;
}

export default function AmazonProductCard({
  product,
  rankIndex,
  compact = false,
  region: regionProp,
  liveItem: liveItemProp,
  alternatives: alternativesProp,
  variations: variationsProp,
  disableAutoFetch = false,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonRegion>("ES");
  const [fetchedItem, setFetchedItem] = useState<AmazonLiveProduct | null>(null);
  const [fetchedAlts, setFetchedAlts] = useState<AmazonLiveProduct[]>([]);
  const [fetchedVariations, setFetchedVariations] = useState<AmazonLiveVariation[]>([]);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = regionProp ?? internalRegion;

  useEffect(() => {
    if (regionProp) return;
    setInternalRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setInternalRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  // Standalone auto-fetch only when not batched by AmazonLiveComparisonBlock
  useEffect(() => {
    if (disableAutoFetch || region !== "ES") return;
    let cancelled = false;
    fetchAmazonBundle({
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.asinES ? [] : [product.queryES],
      variationAsin: product.asinES,
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const item =
        (product.asinES ? bundle.items[product.asinES.toUpperCase()] : null) ||
        bundle.searches[product.queryES]?.[0] ||
        null;
      setFetchedItem(item);
      const searchAlts = (bundle.searches[product.queryES] || []).filter(
        (a) => a.in_stock && a.asin !== item?.asin
      );
      if (searchAlts.length > 0) setFetchedAlts(searchAlts.slice(0, 3));
      if (bundle.variations.length > 1) setFetchedVariations(bundle.variations);
    });
    return () => {
      cancelled = true;
    };
  }, [disableAutoFetch, region, product.asinES, product.queryES]);

  const baseLiveItem = liveItemProp !== undefined ? liveItemProp : fetchedItem;
  const variations = variationsProp ?? fetchedVariations;

  // Automatic SearchItems fallback if an ES item is out of stock and no alternatives were supplied yet
  const [extraOutOfStockAlts, setExtraOutOfStockAlts] = useState<AmazonLiveProduct[]>([]);
  useEffect(() => {
    const isOos = Boolean(region === "ES" && baseLiveItem?.is_out_of_stock);
    const existingAlts = alternativesProp ?? fetchedAlts;
    if (!isOos || existingAlts.length > 0) return;

    let cancelled = false;
    fetchAmazonSearchAlternatives(product.queryES, 4).then((res) => {
      if (cancelled) return;
      const inStockAlts = res.filter(
        (a) => a.in_stock && a.asin !== baseLiveItem?.asin
      );
      setExtraOutOfStockAlts(inStockAlts.slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, [region, baseLiveItem?.is_out_of_stock, baseLiveItem?.asin, alternativesProp, fetchedAlts, product.queryES]);

  const activeVariation =
    variations.length > 1 && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  // Strict Hybrid Mode: live data ONLY when region === "ES" and liveItem exists
  const isLiveEs = region === "ES" && Boolean(baseLiveItem);
  const activeImage = isLiveEs
    ? activeVariation?.image_url ||
      baseLiveItem?.image_large_url ||
      baseLiveItem?.image_medium_url ||
      null
    : null;
  const activePriceDisplay = isLiveEs
    ? activeVariation?.price_display ?? baseLiveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isLiveEs
    ? activeVariation?.list_price_display ?? baseLiveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isLiveEs
    ? activeVariation?.savings_percentage ?? baseLiveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isLiveEs
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(baseLiveItem?.in_stock)
    : false;
  const activeIsOutOfStock = isLiveEs
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(baseLiveItem?.is_out_of_stock)
    : false;
  const activeDirectUrl = isLiveEs
    ? activeVariation?.detail_page_url || baseLiveItem?.detail_page_url || null
    : null;

  const showLivePriceBlock = isLiveEs && Boolean(activePriceDisplay);
  const fetchedAtLabel = isLiveEs ? formatAmazonFetchedAt(baseLiveItem?.fetched_at) : "";

  const inStockAlternatives = (
    alternativesProp && alternativesProp.length > 0
      ? alternativesProp
      : fetchedAlts.length > 0
        ? fetchedAlts
        : extraOutOfStockAlts
  ).filter((alt) => alt.in_stock && alt.asin !== (activeVariation?.asin || baseLiveItem?.asin));

  useEffect(() => {
    setImgFailed(false);
  }, [activeImage]);

  return (
    <article
      data-reveal=""
      className="group rounded-3xl border border-[#100d0c]/15 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-xl sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        {/* HD Amazon Photo in clean white frame (strictly when ES live & image available) */}
        {isLiveEs && activeImage && !imgFailed && (
          <a
            href={activeDirectUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 transition-transform duration-300 group-hover:scale-[1.02] sm:h-44 sm:w-44"
          >
            <img
              src={activeImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {typeof rankIndex === "number" && (
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
                #{rankIndex + 1}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {showLivePriceBlock && activeInStock && !activeIsOutOfStock && (
              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                ✓ En stock
              </span>
            )}
            {isLiveEs && activeIsOutOfStock && (
              <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                Temporalmente sin stock
              </span>
            )}
          </div>

          <h3 className="text-2xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-[26px]">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#0a2a9c]">
            Ideal para: {product.bestFor}
          </p>

          {/* Strict Hybrid Mode: Live EUR price, strikethrough & savings ONLY when ES + live */}
          {showLivePriceBlock && (
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="font-mono text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay &&
                activeListPriceDisplay !== activePriceDisplay && (
                  <span className="font-mono text-sm font-semibold text-[#100d0c]/45 line-through">
                    {activeListPriceDisplay}
                  </span>
                )}
              {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
            </div>
          )}
        </div>

        <div className="shrink-0">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={activeVariation?.asin || product.asinES}
            asinUS={product.asinUS}
            directUrl={activeDirectUrl}
            live={isLiveEs}
            priceDisplay={activePriceDisplay}
            savingsPercentage={activeSavingsPct}
            isOutOfStock={activeIsOutOfStock}
            label="Ver en Amazon"
          />
        </div>
      </div>

      {/* Interactive GetVariations selector when > 1 variations available */}
      {isLiveEs && variations.length > 1 && (
        <div className="mt-4 rounded-2xl border border-[#100d0c]/10 bg-[#faf6f3] p-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
            Opciones y versiones disponibles en Amazon.es:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {variations.slice(0, 6).map((v) => {
              const isSelected =
                (activeVariation?.asin || baseLiveItem?.asin) === v.asin;
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVariationAsin(v.asin)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                    isSelected
                      ? "border-[#c8101a] bg-[#100d0c] text-white"
                      : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                  }`}
                >
                  <span>{v.label}</span>
                  {v.price_display && (
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? "text-[#ece0d8]" : "text-[#100d0c]/65"
                      }`}
                    >
                      {v.price_display}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Out-of-stock amber alert + automatic in-stock alternatives via SearchItems */}
      {isLiveEs && activeIsOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4">
          <p className="text-xs font-black uppercase tracking-wider text-amber-900">
            ⚠ Temporalmente sin stock en Amazon.es
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-900/85">
            Este modelo figura temporalmente agotado en Amazon España. Puedes verificar si ha
            vuelto a estar disponible o valorar estas alternativas equivalentes en stock ahora mismo:
          </p>

          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {inStockAlternatives.slice(0, 3).map((alt) => (
                <a
                  key={alt.asin}
                  href={alt.detail_page_url || "#"}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                >
                  {(alt.image_medium_url || alt.image_large_url) && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#100d0c]">
                      {alt.title || alt.asin}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#100d0c]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="font-mono text-[10px] font-bold text-emerald-700">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {(product.capacitySpec ||
        product.materialSpec ||
        product.mountSpec ||
        product.waterproofSpec) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.capacitySpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Capacidad: {product.capacitySpec}
            </span>
          )}
          {product.materialSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Material: {product.materialSpec}
            </span>
          )}
          {product.mountSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Fijación: {product.mountSpec}
            </span>
          )}
          {product.waterproofSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Estanqueidad: {product.waterproofSpec}
            </span>
          )}
        </div>
      )}

      <p className="mt-4 text-[16px] leading-relaxed text-[#100d0c]/85">
        {product.analysis}
      </p>

      {!compact && product.keySpecs?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#100d0c]/12 bg-[#faf6f3] px-3 py-1 text-xs font-semibold text-[#100d0c]/80"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      {!compact && (product.pros?.length > 0 || product.cons?.length > 0) && (
        <div className="mt-5 grid gap-4 border-t border-[#100d0c]/10 pt-5 sm:grid-cols-2">
          {product.pros?.length > 0 && (
            <div className="rounded-2xl bg-[#0a2a9c]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Puntos fuertes
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.pros.map((pro) => (
                  <li key={pro} className="flex gap-2">
                    <span className="font-black text-[#0a2a9c]">✓</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.cons?.length > 0 && (
            <div className="rounded-2xl bg-[#c8101a]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                Aspectos a valorar
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.cons.map((con) => (
                  <li key={con} className="flex gap-2">
                    <span className="font-black text-[#c8101a]">–</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs text-[#100d0c]/60">
          {showLivePriceBlock && fetchedAtLabel
            ? `Precio y disponibilidad en Amazon.es actualizados el ${fetchedAtLabel}. Pueden variar.`
            : "Enlace directo geolocalizado · Comprueba disponibilidad y precio actualizado en Amazon"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || product.asinES}
          asinUS={product.asinUS}
          directUrl={activeDirectUrl}
          live={isLiveEs}
          priceDisplay={activePriceDisplay}
          savingsPercentage={activeSavingsPct}
          isOutOfStock={activeIsOutOfStock}
          label="Comprobar oferta"
        />
      </div>
    </article>
  );
}
