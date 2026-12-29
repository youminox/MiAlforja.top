import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Equipaje para Moto`,
  description: `Explora el archivo completo de comparativas de alforjas, maletas laterales, baúles traseros, bolsas sobredepósito, rulos impermeables y guías de mototurismo en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const pageNum = Math.max(1, parseInt(sp?.page || "1", 10) || 1);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas."
      description="Índice editorial completo de MiAlforja.top: rankings, análisis técnicos de modelos reales de Givi, SHAD, SW-Motech, Rhinowalk, Kriega y Kemimoto, y guías prácticas para viajar en moto."
      articles={articles}
      basePath="/guias/"
      currentPage={pageNum}
      pageSize={24}
    />
  );
}
