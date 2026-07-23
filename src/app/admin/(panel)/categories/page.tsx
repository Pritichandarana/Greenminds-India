import { db } from "@/lib/db";
import CategoriesManager from "@/components/admin/CategoriesManager";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const [categories, tags] = await Promise.all([
    db.blogCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { posts: true } } },
    }),
    db.blogTag.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { posts: true } } },
    }),
  ]);

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Categories &amp; Tags</h1>
          <p className="page-sub">Organise blog posts into categories and tags</p>
        </div>
      </div>
      <CategoriesManager
        categories={categories.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          description: c.description ?? "",
          postCount: c._count.posts,
        }))}
        tags={tags.map((t) => ({ id: t.id, name: t.name, postCount: t._count.posts }))}
      />
    </>
  );
}
