import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  FileEdit,
  CalendarClock,
  Inbox,
  Mail,
  Plus,
  Award,
  ArrowRight,
} from "lucide-react";
import { db } from "@/lib/db";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminDashboardPage() {
  const [
    totalBlogs,
    publishedBlogs,
    draftBlogs,
    scheduledBlogs,
    newEnquiries,
    subscribers,
    recentBlogs,
    recentEnquiries,
  ] = await Promise.all([
    db.blogPost.count(),
    db.blogPost.count({ where: { status: "PUBLISHED" } }),
    db.blogPost.count({ where: { status: "DRAFT" } }),
    db.blogPost.count({ where: { status: "SCHEDULED" } }),
    db.enquiry.count({ where: { status: "NEW" } }),
    db.subscriber.count({ where: { status: "SUBSCRIBED" } }),
    db.blogPost.findMany({
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: { id: true, title: true, status: true, updatedAt: true },
    }),
    db.enquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, subject: true, status: true, createdAt: true },
    }),
  ]);

  const stats = [
    { label: "Total Blogs", value: totalBlogs, icon: <FileText size={14} /> },
    { label: "Published", value: publishedBlogs, icon: <CheckCircle2 size={14} /> },
    { label: "Drafts", value: draftBlogs, icon: <FileEdit size={14} /> },
    { label: "Scheduled", value: scheduledBlogs, icon: <CalendarClock size={14} /> },
    { label: "New Enquiries", value: newEnquiries, icon: <Inbox size={14} /> },
    { label: "Subscribers", value: subscribers, icon: <Mail size={14} /> },
  ];

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="page-sub">Overview of website content and activity</p>
        </div>
        <div className="adm-page-actions">
          <Link href="/admin/blogs/new" className="adm-btn adm-btn-primary">
            <Plus size={15} /> New Blog
          </Link>
          <Link href="/admin/certificates" className="adm-btn adm-btn-outline">
            <Award size={15} /> Add Certificate
          </Link>
          <Link href="/admin/enquiries" className="adm-btn adm-btn-outline">
            <Inbox size={15} /> View Enquiries
          </Link>
        </div>
      </div>

      <div className="adm-stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="adm-stat">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">
              {stat.icon}
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className="adm-two-col">
        <section className="adm-card adm-card-pad" aria-labelledby="recent-blogs-title">
          <h2 className="adm-card-title" id="recent-blogs-title">
            <FileText size={16} /> Recent Blog Activity
          </h2>
          {recentBlogs.length === 0 ? (
            <div className="adm-empty">
              <FileText size={34} />
              <p className="empty-title">No blog posts yet</p>
              <p className="empty-sub">Create your first blog post to see activity here.</p>
              <Link href="/admin/blogs/new" className="adm-btn adm-btn-primary adm-btn-sm">
                <Plus size={14} /> New Blog
              </Link>
            </div>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-table" style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th scope="col">Title</th>
                    <th scope="col">Status</th>
                    <th scope="col">Updated</th>
                    <th scope="col">
                      <span className="adm-visually-hidden">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentBlogs.map((post) => (
                    <tr key={post.id}>
                      <td className="cell-title">{post.title}</td>
                      <td><StatusBadge status={post.status} /></td>
                      <td className="cell-muted">{formatDate(post.updatedAt)}</td>
                      <td>
                        <Link
                          href={`/admin/blogs/${post.id}/edit`}
                          className="adm-btn adm-btn-ghost adm-btn-sm"
                        >
                          Edit <ArrowRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="adm-card adm-card-pad" aria-labelledby="recent-enquiries-title">
          <h2 className="adm-card-title" id="recent-enquiries-title">
            <Inbox size={16} /> Recent Enquiries
          </h2>
          {recentEnquiries.length === 0 ? (
            <div className="adm-empty">
              <Inbox size={34} />
              <p className="empty-title">No enquiries yet</p>
              <p className="empty-sub">
                Contact form submissions from the website will appear here.
              </p>
            </div>
          ) : (
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {recentEnquiries.map((enquiry) => (
                <li
                  key={enquiry.id}
                  style={{
                    borderBottom: "1px solid var(--adm-border)",
                    paddingBottom: 10,
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                  }}
                >
                  <span style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
                    <strong style={{ fontSize: 13.5 }}>{enquiry.name}</strong>
                    <StatusBadge status={enquiry.status} />
                  </span>
                  <span className="cell-muted" style={{ fontSize: 12.5 }}>
                    {enquiry.subject ?? "General enquiry"} · {formatDate(enquiry.createdAt)}
                  </span>
                </li>
              ))}
              <li>
                <Link href="/admin/enquiries" className="adm-btn adm-btn-ghost adm-btn-sm">
                  View all enquiries <ArrowRight size={13} />
                </Link>
              </li>
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
