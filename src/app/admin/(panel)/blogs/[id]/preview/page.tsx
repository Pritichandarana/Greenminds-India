import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil, Calendar, Clock, User } from "lucide-react";
import { db } from "@/lib/db";
import { sanitizeRichText } from "@/lib/sanitize";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

export default async function BlogPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await db.blogPost.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!post) notFound();

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Preview</h1>
          <p className="page-sub">
            Internal preview — this is how the article body will read on the website.
          </p>
        </div>
        <div className="adm-page-actions">
          <Link href="/admin/blogs" className="adm-btn adm-btn-ghost">
            <ArrowLeft size={15} /> Back to Blogs
          </Link>
          <Link href={`/admin/blogs/${post.id}/edit`} className="adm-btn adm-btn-primary">
            <Pencil size={15} /> Edit Post
          </Link>
        </div>
      </div>

      <article className="adm-card adm-card-pad" style={{ maxWidth: 820 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 14 }}>
          <StatusBadge status={post.status} />
          {post.category && (
            <span className="adm-badge adm-badge-gray">{post.category.name}</span>
          )}
          {post.isFeatured && <span className="adm-badge adm-badge-amber">Featured</span>}
        </div>

        <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 10px", lineHeight: 1.2 }}>
          {post.title}
        </h2>
        <p style={{ color: "var(--adm-muted)", fontSize: 15, margin: "0 0 16px" }}>
          {post.excerpt}
        </p>

        <div
          style={{
            display: "flex",
            gap: 16,
            fontSize: 12.5,
            color: "var(--adm-muted)",
            borderBottom: "1px solid var(--adm-border)",
            paddingBottom: 14,
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          {post.authorName && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <User size={13} /> {post.authorName}
              {post.authorRole ? ` · ${post.authorRole}` : ""}
            </span>
          )}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <Calendar size={13} />
            {(post.publishedAt ?? post.updatedAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </span>
          {post.readTime && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Clock size={13} /> {post.readTime}
            </span>
          )}
        </div>

        {post.featuredImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt ?? post.title}
            style={{
              width: "100%",
              borderRadius: 12,
              border: "1px solid var(--adm-border)",
              marginBottom: 22,
            }}
          />
        )}

        <div
          className="adm-preview-body"
          style={{ fontSize: 15.5, lineHeight: 1.7 }}
          dangerouslySetInnerHTML={{ __html: sanitizeRichText(post.content) }}
        />
      </article>
    </>
  );
}
