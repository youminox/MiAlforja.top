"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  id: string;
  name: string;
  badge: string;
  specs: string;
  bestFor: string;
  articleSlug: string;
  fallbackImage: string;
  queryES: string;
  queryUS: string;
}

const FLAGSHIP_MOTO_PRODUCTS: ShowcaseItem[] = [
  {
    id: "shad-sh58x",
    name: "Shad SH58X Expandable",
    badge: "Top Baúl 2 Cascos",
    specs: "46 / 52 / 58 L · Parrilla incluida",
    bestFor: "Uso diario en ciudad y viajes largos con pasajero",
    articleSlug: "shad-sh58x-expandable-analisis-opiniones",
    fallbackImage: "/images/articles/shad-sh58x-expandable-analisis-opiniones.webp",
    queryES: "Shad SH58X Expandable baul moto",
    queryUS: "Shad SH58X Expandable top case",
  },
  {
    id: "givi-grt720",
    name: "Givi GRT720 Canyon 50L",
    badge: "Estrella Trail / Off-Road",
    specs: "25 + 25 L · Monokey · IPX5",
    bestFor: "Maxitrail y pistas exigentes con herrajes laterales",
    articleSlug: "givi-grt720-canyon-alforjas-trail-analisis",
    fallbackImage: "/images/articles/givi-grt720-canyon-alforjas-trail-analisis.webp",
    queryES: "Givi GRT720 Canyon alforjas impermeables",
    queryUS: "Givi GRT720 Canyon waterproof saddlebags",
  },
  {
    id: "rhinowalk-48l",
    name: "Rhinowalk MT1448 48L",
    badge: "Calidad-Precio Rackless",
    specs: "24 + 24 L · PVC 500D IPX6",
    bestFor: "Alforjas 100% estancas sin necesidad de herrajes",
    articleSlug: "rhinowalk-alforjas-impermeables-48l-analisis",
    fallbackImage: "/images/articles/rhinowalk-alforjas-impermeables-48l-analisis.webp",
    queryES: "Rhinowalk alforjas impermeables moto 48L",
    queryUS: "Rhinowalk waterproof motorcycle saddlebags 48L",
  },
  {
    id: "kriega-us20",
    name: "Kriega US-20 Drypack",
    badge: "Modular 100% Estanca",
    specs: "20 L · Cordura 420D · Roll-top",
    bestFor: "Bolsa de sillín expandible para naked, sport y trail",
    articleSlug: "kriega-us-20-drypack-bolsa-sillin-analisis",
    fallbackImage: "/images/articles/kriega-us-20-drypack-bolsa-sillin-analisis.webp",
    queryES: "Kriega US-20 Drypack bolsa sillin moto",
    queryUS: "Kriega US-20 Drypack motorcycle tail bag",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveProduct | null>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") {
      setLiveMap({});
      return;
    }

    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: FLAGSHIP_MOTO_PRODUCTS.map((p) => p.queryES),
      country: "ES",
    }).then((bundle) => {
      if (cancelled || !bundle.live) return;
      const next: Record<string, AmazonLiveProduct | null> = {};
      for (const item of FLAGSHIP_MOTO_PRODUCTS) {
        next[item.id] = bundle.searches[item.queryES]?.[0] || null;
      }
      setLiveMap(next);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyLiveEs =
    region === "ES" &&
    Object.values(liveMap).some((item) => Boolean(item?.price_display));
  const fetchedAt = anyLiveEs
    ? formatAmazonFetchedAt(
        Object.values(liveMap).find((item) => Boolean(item?.fetched_at))?.fetched_at
      )
    : "";

  return (
    <section
      id="escaparate-amazon"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#faf5f1] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
                Selección Estrella · Equipaje Moto en Amazon
              </span>
              {anyLiveEs && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  Precios y stock en vivo · Amazon.es
                </span>
              )}
            </div>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Los 4 sistemas más buscados por motoviajeros.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Acceso directo geolocalizado a los modelos de referencia en alforjas impermeables,
              baúles extensibles y bolsas de sillín probados en nuestras guías técnicas.
            </p>
          </div>
          <Link href="/guias/" className="more">
            Ver todas las comparativas
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_MOTO_PRODUCTS.map((item) => {
            const liveItem = region === "ES" ? liveMap[item.id] : null;
            const isLiveEs = Boolean(liveItem);
            const liveImage =
              isLiveEs && !failedImages[item.id]
                ? liveItem?.image_large_url || liveItem?.image_medium_url || null
                : null;
            const showLivePrice = isLiveEs && Boolean(liveItem?.price_display);

            return (
              <article
                key={item.id}
                data-reveal=""
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/14 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div
                  className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden ${
                    liveImage ? "bg-white p-4" : "bg-[#ece0d8]"
                  }`}
                >
                  {liveImage ? (
                    <img
                      src={liveImage}
                      alt={item.name}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <img
                      src={item.fallbackImage}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}

                  <span className="absolute left-3 top-3 inline-flex rounded-full bg-[#100d0c]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#ece0d8]">
                    {item.badge}
                  </span>

                  {showLivePrice &&
                    typeof liveItem?.savings_percentage === "number" &&
                    liveItem.savings_percentage > 0 && (
                      <span className="absolute right-3 top-3 inline-flex rounded-full bg-emerald-600 px-2.5 py-1 font-mono text-[11px] font-black text-white shadow">
                        -{liveItem.savings_percentage}%
                      </span>
                    )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] font-bold text-[#0a2a9c]">
                    {item.specs}
                  </p>
                  <h3 className="mt-1.5 text-xl font-black leading-snug tracking-[-0.025em] text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#100d0c]/75">
                    {item.bestFor}
                  </p>

                  {/* Strict Hybrid Mode: live price + stock ONLY in ES + live */}
                  {showLivePrice && (
                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-[#faf5f1] px-3.5 py-2.5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xl font-black text-[#100d0c]">
                          {liveItem?.price_display}
                        </span>
                        {liveItem?.list_price_display &&
                          liveItem.list_price_display !== liveItem.price_display && (
                            <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                              {liveItem.list_price_display}
                            </span>
                          )}
                      </div>
                      {liveItem?.is_out_of_stock ? (
                        <span className="font-mono text-[10px] font-bold text-amber-800">
                          Sin stock
                        </span>
                      ) : liveItem?.in_stock ? (
                        <span className="font-mono text-[10px] font-bold text-emerald-700">
                          ✓ En stock
                        </span>
                      ) : null}
                    </div>
                  )}

                  <div className="mt-4 flex flex-col gap-2">
                    <AmazonButton
                      queryES={item.queryES}
                      queryUS={item.queryUS}
                      directUrl={liveItem?.detail_page_url}
                      live={isLiveEs}
                      priceDisplay={liveItem?.price_display}
                      savingsPercentage={liveItem?.savings_percentage}
                      isOutOfStock={Boolean(liveItem?.is_out_of_stock)}
                      label="Ver en Amazon"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black tracking-tight text-white transition-all hover:bg-[#a90c15]"
                    />
                    <Link
                      href={`/${item.articleSlug}/`}
                      className="inline-flex items-center justify-center py-1 font-mono text-[11px] font-bold text-[#100d0c]/75 transition-colors hover:text-[#c8101a]"
                    >
                      Leer análisis técnico →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {anyLiveEs && fetchedAt && (
          <p className="mt-6 text-xs text-[#100d0c]/60">
            Precios y disponibilidad de Amazon.es actualizados el {fetchedAt}. Los precios
            pueden variar en el momento de la compra.
          </p>
        )}
      </div>
    </section>
  );
}
