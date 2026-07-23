import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import BlogEditor, { type BlogEditorInitial } from "@/components/admin/BlogEditor";

export const dynamic = "force-dynamic";

function toLocalDatetimeValue(date: Date | null): string {
  if (!date) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, categories, tags] = await Promise.all([
    db.blogPost.findUnique({
      where: { id },
      include: { tags: { include: { tag: true } } },
    }),
    db.blogCategory.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    db.blogTag.findMany({ orderBy: { name: "asc" }, select: { name: true } }),
  ]);
  if (!post) notFound();

  const initial: BlogEditorInitial = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    featuredImage: post.featuredImage ?? "",
    featuredImageAlt: post.featuredImageAlt ?? "",
    categoryId: post.categoryId ?? "",
    tags: post.tags.map((t) => t.tag.name),
    status: post.status,
    scheduledAt: toLocalDatetimeValue(post.scheduledAt),
    readTime: post.readTime ?? "",
    seoTitle: post.seoTitle ?? "",
    seoDescription: post.seoDescription ?? "",
    canonicalUrl: post.canonicalUrl ?? "",
    ogImage: post.ogImage ?? "",
    isFeatured: post.isFeatured,
    authorName: post.authorName ?? "",
    authorRole: post.authorRole ?? "",
  };

  return (
    <BlogEditor
      initial={initial}
      categories={categories}
      allTags={tags.map((t) => t.name)}
    />
  );
}
