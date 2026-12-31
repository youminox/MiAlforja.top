"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonLinkInput,
  type AmazonRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkInput {
  label?: string;
  className?: string;
  /** Optional direct live Amazon.es URL returned by Creators API */
  directUrl?: string | null;
  /** Strict Hybrid Mode: only rendered when active region === "ES" and live === true */
  live?: boolean;
  priceDisplay?: string | null;
  savingsPercentage?: number | null;
  isOutOfStock?: boolean;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label = "Ver en Amazon",
  className = "",
  directUrl,
  live = false,
  priceDisplay,
  savingsPercentage,
  isOutOfStock = false,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");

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

  const showLiveEsData = region === "ES" && live && Boolean(priceDisplay);
  const href =
    region === "ES" && live && directUrl
      ? directUrl
      : buildAmazonAffiliateUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeTag = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={
        className ||
        "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#c8101a] px-6 py-2.5 text-sm font-black tracking-tight text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#a90c15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8101a] focus-visible:ring-offset-2"
      }
    >
      <span>{isOutOfStock && region === "ES" && live ? "Ver disponibilidad" : label}</span>
      {showLiveEsData ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-bold">
          <span>{priceDisplay}</span>
          {typeof savingsPercentage === "number" && savingsPercentage > 0 && (
            <span className="rounded bg-emerald-400/25 px-1 text-[10px] text-emerald-100">
              -{savingsPercentage}%
            </span>
          )}
        </span>
      ) : (
        <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px] font-semibold">
          {storeTag}
        </span>
      )}
    </a>
  );
}
