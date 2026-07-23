import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { Search, Inbox, Eye, Download, ShieldAlert, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import {
  deleteEnquiryAction,
  setEnquiryStatusAction,
} from "@/lib/actions/enquiries";
import Pagination from "@/components/admin/Pagination";
import RowActionForm from "@/components/admin/RowActionForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { ENQUIRY_STATUSES } from "@/lib/validation";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 15;

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; from?: string; to?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const status = ENQUIRY_STATUSES.includes(params.status as never) ? params.status : "";
  const from = params.from ?? "";
  const to = params.to ?? "";
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);

  const createdAt: Prisma.DateTimeFilter = {};
  if (from && !Number.isNaN(new Date(from).getTime())) createdAt.gte = new Date(from);
  if (to && !Number.isNaN(new Date(to).getTime())) {
    const end = new Date(to);
    end.setHours(23, 59, 59, 999);
    createdAt.lte = end;
  }

  const where: Prisma.EnquiryWhereInput = {
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { company: { contains: q } },
            { subject: { contains: q } },
          ],
        }
      : {}),
    ...(status ? { status } : {}),
    ...(createdAt.gte || createdAt.lte ? { createdAt } : {}),
  };

  const [totalItems, enquiries] = await Promise.all([
    db.enquiry.count({ where }),
    db.enquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  const exportParams = new URLSearchParams();
  if (q) exportParams.set("q", q);
  if (status) exportParams.set("status", status);
  if (from) exportParams.set("from", from);
  if (to) exportParams.set("to", to);

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Enquiries</h1>
          <p className="page-sub">Contact form submissions from the website</p>
        </div>
        <div className="adm-page-actions">
          <a
            href={`/admin/enquiries/export${exportParams.size ? `?${exportParams}` : ""}`}
            className="adm-btn adm-btn-outline"
          >
            <Download size={15} /> Export CSV
          </a>
        </div>
      </div>

      <form className="adm-filterbar" method="get" role="search">
        <div className="filter-search">
          <Search size={15} aria-hidden />
          <input
            type="search"
            name="q"
            className="adm-input"
            placeholder="Search name, email, company..."
            defaultValue={q}
            aria-label="Search enquiries"
          />
        </div>
        <select name="status" className="adm-select" defaultValue={status} aria-label="Filter by status">
          <option value="">All statuses</option>
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>{s.replace("_", " ")}</option>
          ))}
        </select>
        <input type="date" name="from" className="adm-input" style={{ width: "auto" }} defaultValue={from} aria-label="From date" />
        <input type="date" name="to" className="adm-input" style={{ width: "auto" }} defaultValue={to} aria-label="To date" />
        <button type="submit" className="adm-btn adm-btn-outline">Apply</button>
      </form>

      <div className="adm-card">
        {enquiries.length === 0 ? (
          <div className="adm-empty">
            <Inbox size={36} />
            <p className="empty-title">No enquiries found</p>
            <p className="empty-sub">
              {q || status || from || to
                ? "Try adjusting your search or filters."
                : "Contact form submissions will appear here."}
            </p>
          </div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Subject</th>
                  <th scope="col">Status</th>
                  <th scope="col">Received</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td className="cell-title">
                      {enquiry.name}
                      {enquiry.company && (
                        <span className="cell-muted" style={{ display: "block" }}>
                          {enquiry.company}
                        </span>
                      )}
                    </td>
                    <td className="cell-muted">
                      {enquiry.email}
                      {enquiry.phone && <span style={{ display: "block" }}>{enquiry.phone}</span>}
                    </td>
                    <td className="cell-muted" style={{ maxWidth: 200 }}>
                      {enquiry.subject ?? "—"}
                    </td>
                    <td><StatusBadge status={enquiry.status} /></td>
                    <td className="cell-muted">
                      {enquiry.createdAt.toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td>
                      <div className="adm-row-actions">
                        <Link
                          href={`/admin/enquiries/${enquiry.id}`}
                          className="adm-btn adm-btn-outline adm-btn-sm"
                        >
                          <Eye size={13} /> View
                        </Link>
                        {enquiry.status !== "SPAM" && (
                          <RowActionForm
                            action={setEnquiryStatusAction.bind(null, enquiry.id, "SPAM")}
                            label="Spam"
                            icon={<ShieldAlert size={13} />}
                            variant="ghost"
                          />
                        )}
                        <RowActionForm
                          action={deleteEnquiryAction.bind(null, enquiry.id)}
                          label=""
                          title="Delete enquiry"
                          icon={<Trash2 size={13} />}
                          variant="danger"
                          confirm={{
                            title: "Delete this enquiry?",
                            body: `The enquiry from ${enquiry.name} will be permanently deleted.`,
                            confirmLabel: "Delete enquiry",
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
        basePath="/admin/enquiries"
        searchParams={{ q, status, from, to }}
      />
    </>
  );
}
