import type { Metadata } from "next";
import {
  getPublicBlogArticles,
  getPublicBlogCategories,
} from "@/lib/blog-public";
import BlogListingClient from "./BlogListingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Knowledge Hub | Green Minds India",
  description:
    "Expert articles, regulatory updates, ESG frameworks, compliance guides, carbon management strategies, and sustainability best practices from Green Minds India.",
};

export default async function BlogListingPage() {
  const [articles, categories] = await Promise.all([
    getPublicBlogArticles(),
    getPublicBlogCategories(),
  ]);
  return <BlogListingClient articles={articles} categories={categories} />;
}
