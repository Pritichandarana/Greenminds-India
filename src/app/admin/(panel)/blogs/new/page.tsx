import { db } from "@/lib/db";
import { requireAdminPage } from "@/lib/auth";
import BlogEditor, { type BlogEditorInitial } from "@/components/admin/BlogEditor";

export const dynamic = "force-dynamic";

export default async function NewBlogPage() {
  const admin = await requireAdminPage();
  const [categories, tags] = await Promise.all([
    db.blogCategory.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    db.blogTag.findMany({ orderBy: { name: "asc" }, select: { name: true } }),
  ]);

  const initial: BlogEditorInitial = {
    id: null,
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    featuredImage: "",
    featuredImageAlt: "",
    categoryId: "",
    tags: [],
    status: "DRAFT",
    scheduledAt: "",
    readTime: "",
    seoTitle: "",
    seoDescription: "",
    canonicalUrl: "",
    ogImage: "",
    isFeatured: false,
    authorName: admin.name,
    authorRole: "",
  };

  return (
    <BlogEditor
      initial={initial}
      categories={categories}
      allTags={tags.map((t) => t.name)}
    />
  );
}
