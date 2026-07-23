import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicBlogArticle, getPublicBlogArticles } from "@/lib/blog-public";
import BlogDetailClient from "./BlogDetailClient";

export const dynamic = "force-dynamic";

interface BlogDetailParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogDetailParams): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicBlogArticle(slug);
  if (!article) {
    return { title: "Article Not Found | Green Minds India" };
  }
  return {
    title: `${article.seoTitle} | Green Minds India`,
    description: article.seoDescription,
    alternates: article.canonicalUrl ? { canonical: article.canonicalUrl } : undefined,
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      type: "article",
      ...(article.ogImage ? { images: [{ url: article.ogImage }] } : {}),
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailParams) {
  const { slug } = await params;
  const article = await getPublicBlogArticle(slug);
  if (!article) notFound();

  const allArticles = await getPublicBlogArticles();
  const relatedArticles = allArticles
    .filter((a) => a.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === article.category ? 0 : 1;
      const bMatch = b.category === article.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription,
    image: article.ogImage ?? article.image,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: "Green Minds India" },
    datePublished: article.date,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BlogDetailClient article={article} relatedArticles={relatedArticles} />
    </>
  );
}
