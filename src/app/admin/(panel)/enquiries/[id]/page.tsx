import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone, Building2, Globe } from "lucide-react";
import { db } from "@/lib/db";
import EnquiryDetail from "@/components/admin/EnquiryDetail";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminEnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const enquiry = await db.enquiry.findUnique({ where: { id } });
  if (!enquiry) notFound();

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Enquiry from {enquiry.name}</h1>
          <p className="page-sub">
            Received{" "}
            {enquiry.createdAt.toLocaleString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <div className="adm-page-actions">
          <Link href="/admin/enquiries" className="adm-btn adm-btn-ghost">
            <ArrowLeft size={15} /> All Enquiries
          </Link>
        </div>
      </div>

      <div className="adm-two-col">
        <div className="adm-card adm-card-pad">
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16 }}>
            <StatusBadge status={enquiry.status} />
            {enquiry.sourcePage && (
              <span className="adm-badge adm-badge-gray">
                <Globe size={11} /> {enquiry.sourcePage}
              </span>
            )}
          </div>

          <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", margin: 0, fontSize: 13.5 }}>
            <dt style={{ color: "var(--adm-muted)", fontWeight: 650 }}><Mail size={13} style={{ verticalAlign: -2 }} /> Email</dt>
            <dd style={{ margin: 0 }}>
              <a href={`mailto:${enquiry.email}`} style={{ color: "var(--adm-secondary)" }}>{enquiry.email}</a>
            </dd>
            <dt style={{ color: "var(--adm-muted)", fontWeight: 650 }}><Phone size={13} style={{ verticalAlign: -2 }} /> Phone</dt>
            <dd style={{ margin: 0 }}>{enquiry.phone ?? "—"}</dd>
            <dt style={{ color: "var(--adm-muted)", fontWeight: 650 }}><Building2 size={13} style={{ verticalAlign: -2 }} /> Company</dt>
            <dd style={{ margin: 0 }}>{enquiry.company ?? "—"}</dd>
            <dt style={{ color: "var(--adm-muted)", fontWeight: 650 }}>Subject</dt>
            <dd style={{ margin: 0 }}>{enquiry.subject ?? "General enquiry"}</dd>
          </dl>

          <hr className="adm-divider" />
          <h2 className="adm-card-title">Message</h2>
          <p style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.65, margin: 0 }}>
            {enquiry.message}
          </p>
        </div>

        <div className="adm-card adm-card-pad">
          <h2 className="adm-card-title">Manage</h2>
          <EnquiryDetail id={enquiry.id} status={enquiry.status} notes={enquiry.notes ?? ""} />
        </div>
      </div>
    </>
  );
}
