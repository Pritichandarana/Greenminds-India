import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { sanitizeRichText } from "@/lib/sanitize";
import type { PublicBlogArticle } from "@/lib/blog-types";

export type { PublicBlogArticle } from "@/lib/blog-types";

const FALLBACK_IMAGE = "/images/blog_hero_main.png";

/**
 * A post is publicly visible when it is PUBLISHED with a publish date in the
 * past, or SCHEDULED with a schedule date that has passed.
 */
function publiclyVisibleWhere(now: Date): Prisma.BlogPostWhereInput {
  return {
    OR: [
      { status: "PUBLISHED", publishedAt: { lte: now } },
      { status: "SCHEDULED", scheduledAt: { lte: now } },
    ],
  };
}

type PostWithCategory = Prisma.BlogPostGetPayload<{ include: { category: true } }>;

function toPublicArticle(post: PostWithCategory): PublicBlogArticle {
  return {
    slug: post.slug,
    title: post.title,
    category: post.category?.name ?? "General",
    excerpt: post.excerpt,
    author: post.authorName ?? "Green Minds India",
    authorRole: post.authorRole ?? "",
    date: (post.publishedAt ?? post.scheduledAt ?? post.createdAt).toLocaleDateString(
      "en-US",
      { month: "long", day: "2-digit", year: "numeric" }
    ),
    readTime: post.readTime ?? "5 min read",
    image: post.featuredImage ?? FALLBACK_IMAGE,
    featured: post.isFeatured,
    contentHtml: sanitizeRichText(post.content),
    seoTitle: post.seoTitle ?? post.title,
    seoDescription: post.seoDescription ?? post.excerpt,
    canonicalUrl: post.canonicalUrl,
    ogImage: post.ogImage ?? post.featuredImage,
    imageAlt: post.featuredImageAlt ?? post.title,
  };
}

export async function getPublicBlogArticles(): Promise<PublicBlogArticle[]> {
  const now = new Date();
  const posts = await db.blogPost.findMany({
    where: publiclyVisibleWhere(now),
    include: { category: true },
    orderBy: { publishedAt: "desc" },
  });
  return posts.map(toPublicArticle);
}

export async function getPublicBlogArticle(
  slug: string
): Promise<PublicBlogArticle | null> {
  const now = new Date();
  const post = await db.blogPost.findFirst({
    where: { slug, ...publiclyVisibleWhere(now) },
    include: { category: true },
  });
  return post ? toPublicArticle(post) : null;
}

export async function getPublicBlogCategories(): Promise<string[]> {
  const categories = await db.blogCategory.findMany({ orderBy: { name: "asc" } });
  return categories.map((c) => c.name);
}
