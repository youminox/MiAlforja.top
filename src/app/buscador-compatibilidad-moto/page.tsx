import type { Metadata } from "next";
import MotoCompatibilityFinder from "@/components/MotoCompatibilityFinder";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Compatibilidad de Alforjas, Maletas y Baúles por Moto`,
  description:
    "Comprueba qué alforjas, maletas laterales, baúles traseros y bolsas sobredepósito (Givi Monokey/Tanklock, SHAD 3P/4P/Click, SW-Motech PRO o Rackless) son compatibles con tu marca, modelo y año de moto.",
  alternates: { canonical: `${SITE_URL}/buscador-compatibilidad-moto/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/buscador-compatibilidad-moto/`,
    title: `Buscador de Compatibilidad por Moto | ${SITE_DOMAIN}`,
    description:
      "Filtra más de 55 motocicletas reales por marca, modelo y año para elegir herrajes, baúles y alforjas sin errores de montaje.",
  },
};

export default function BuscadorCompatibilidadMotoPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-16">
      <MotoCompatibilityFinder publishedSlugs={publishedSlugs} />
    </div>
  );
}
