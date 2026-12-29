import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ArticleLayout from "@/components/ArticleLayout";

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: `Artículo no encontrado | ${SITE_DOMAIN}`,
      robots: { index: false, follow: false },
    };
  }

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: canonicalUrl },
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      locale: "es_ES",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      ...(article.requiresImage && article.image
        ? { images: [{ url: `${SITE_URL}${article.image}`, width: 840, height: 560 }] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedPublishedArticles(article, 6);
  return <ArticleLayout article={article} related={related} />;
}
