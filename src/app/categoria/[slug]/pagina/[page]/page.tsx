import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getClusterById, SITE_URL } from "@/lib/site";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  if (!cluster) return { title: "Categoría no encontrada", robots: { index: false, follow: false } };

  const canonical =
    pageNum === 1
      ? `${SITE_URL}/categoria/${cluster.id}/`
      : `${SITE_URL}/categoria/${cluster.id}/pagina/${pageNum}/`;

  return {
    title: `${cluster.name} — Página ${pageNum}`,
    description: cluster.description,
    alternates: { canonical },
    robots: pageNum > 1 ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) notFound();

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const articles = getPublishedArticlesByCluster(cluster.id);

  return (
    <ClusterHubView
      cluster={cluster}
      title={cluster.name}
      description={cluster.description}
      articles={articles}
      basePath={`/categoria/${cluster.id}/`}
      currentPage={pageNum}
    />
  );
}
