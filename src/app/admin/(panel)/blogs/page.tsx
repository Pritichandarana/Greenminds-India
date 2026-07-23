import Link from "next/link";
import type { Prisma } from "@prisma/client";
import {
  Plus,
  Search,
  FileText,
  Pencil,
  Eye,
  Copy,
  Upload,
  Download,
  Archive,
  Trash2,
} from "lucide-react";
import { db } from "@/lib/db";
import {
  deleteBlogPostAction,
  duplicateBlogPostAction,
  setBlogStatusAction,
} from "@/lib/actions/blogs";
import Pagination from "@/components/admin/Pagination";
import RowActionForm from "@/components/admin/RowActionForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { BLOG_STATUSES } from "@/lib/validation";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 12;

interface BlogsSearchParams {
  q?: string;
  status?: string;
  category?: string;
  sort?: string;
  page?: string;
}

function formatDate(date: Date | null): string {
  if (!date) return "—";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function AdminBlogsPage({
  searchParams,
}: {
  searchParams: Promise<BlogsSearchParams>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const status = BLOG_STATUSES.includes(params.status as never) ? params.status : "";
  const categoryId = params.category ?? "";
  const sort = params.sort === "published" ? "published" : "updated";
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);

  const where: Prisma.BlogPostWhereInput = {
    ...(q ? { title: { contains: q } } : {}),
    ...(status ? { status } : {}),
    ...(categoryId ? { categoryId } : {}),
  };

  const [totalItems, posts, categories] = await Promise.all([
    db.blogPost.count({ where }),
    db.blogPost.findMany({
      where,
      include: { category: true },
      orderBy: sort === "published" ? { publishedAt: "desc" } : { updatedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.blogCategory.findMany({ orderBy: { name: "asc" } }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Blogs</h1>
          <p className="page-sub">Create, publish and manage blog posts</p>
        </div>
        <div className="adm-page-actions">
          <Link href="/admin/blogs/new" className="adm-btn adm-btn-primary">
            <Plus size={15} /> New Blog
          </Link>
        </div>
      </div>

      <form className="adm-filterbar" method="get" role="search">
        <div className="filter-search">
          <Search size={15} aria-hidden />
          <input
            type="search"
            name="q"
            className="adm-input"
            placeholder="Search by title..."
            defaultValue={q}
            aria-label="Search blogs by title"
          />
        </div>
        <select name="status" className="adm-select" defaultValue={status} aria-label="Filter by status">
          <option value="">All statuses</option>
          {BLOG_STATUSES.map((s) => (
            <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>
          ))}
        </select>
        <select name="category" className="adm-select" defaultValue={categoryId} aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select name="sort" className="adm-select" defaultValue={sort} aria-label="Sort order">
          <option value="updated">Recently updated</option>
          <option value="published">Recently published</option>
        </select>
        <button type="submit" className="adm-btn adm-btn-outline">Apply</button>
      </form>

      <div className="adm-card">
        {posts.length === 0 ? (
          <div className="adm-empty">
            <FileText size={36} />
            <p className="empty-title">No blog posts found</p>
            <p className="empty-sub">
              {q || status || categoryId
                ? "Try adjusting your search or filters."
                : "Create your first blog post to get started."}
            </p>
            <Link href="/admin/blogs/new" className="adm-btn adm-btn-primary adm-btn-sm">
              <Plus size={14} /> New Blog
            </Link>
          </div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Status</th>
                  <th scope="col">Category</th>
                  <th scope="col">Published</th>
                  <th scope="col">Updated</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className="cell-title" style={{ maxWidth: 320 }}>
                      {post.title}
                      {post.isFeatured && (
                        <span className="adm-badge adm-badge-amber" style={{ marginLeft: 8 }}>
                          Featured
                        </span>
                      )}
                      <span className="cell-muted" style={{ display: "block" }}>/{post.slug}</span>
                    </td>
                    <td><StatusBadge status={post.status} /></td>
                    <td className="cell-muted">{post.category?.name ?? "—"}</td>
                    <td className="cell-muted">
                      {post.status === "SCHEDULED"
                        ? `Sched. ${formatDate(post.scheduledAt)}`
                        : formatDate(post.publishedAt)}
                    </td>
                    <td className="cell-muted">{formatDate(post.updatedAt)}</td>
                    <td>
                      <div className="adm-row-actions">
                        <Link
                          href={`/admin/blogs/${post.id}/edit`}
                          className="adm-btn adm-btn-outline adm-btn-sm"
                        >
                          <Pencil size={13} /> Edit
                        </Link>
                        <Link
                          href={`/admin/blogs/${post.id}/preview`}
                          className="adm-btn adm-btn-ghost adm-btn-sm"
                        >
                          <Eye size={13} /> Preview
                        </Link>
                        {post.status === "PUBLISHED" ? (
                          <RowActionForm
                            action={setBlogStatusAction.bind(null, post.id, "DRAFT")}
                            label="Unpublish"
                            icon={<Download size={13} />}
                            variant="ghost"
                          />
                        ) : (
                          <RowActionForm
                            action={setBlogStatusAction.bind(null, post.id, "PUBLISHED")}
                            label="Publish"
                            icon={<Upload size={13} />}
                            variant="secondary"
                          />
                        )}
                        <RowActionForm
                          action={duplicateBlogPostAction.bind(null, post.id)}
                          label="Duplicate"
                          icon={<Copy size={13} />}
                          variant="ghost"
                        />
                        {post.status !== "ARCHIVED" && (
                          <RowActionForm
                            action={setBlogStatusAction.bind(null, post.id, "ARCHIVED")}
                            label="Archive"
                            icon={<Archive size={13} />}
                            variant="ghost"
                          />
                        )}
                        <RowActionForm
                          action={deleteBlogPostAction.bind(null, post.id)}
                          label="Delete"
                          icon={<Trash2 size={13} />}
                          variant="danger"
                          confirm={{
                            title: "Delete this blog post?",
                            body: `"${post.title}" will be permanently removed from the website and admin. This cannot be undone.`,
                            confirmLabel: "Delete post",
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        basePath="/admin/blogs"
        searchParams={{ q, status, category: categoryId, sort }}
      />
    </>
  );
}
