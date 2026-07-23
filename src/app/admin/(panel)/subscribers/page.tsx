import type { Prisma } from "@prisma/client";
import { Search, Mail, Download, UserMinus, Trash2 } from "lucide-react";
import { db } from "@/lib/db";
import {
  deleteSubscriberAction,
  unsubscribeSubscriberAction,
} from "@/lib/actions/subscribers";
import Pagination from "@/components/admin/Pagination";
import RowActionForm from "@/components/admin/RowActionForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { SUBSCRIBER_STATUSES } from "@/lib/validation";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;

export default async function AdminSubscribersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const status = SUBSCRIBER_STATUSES.includes(params.status as never) ? params.status : "";
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);

  const where: Prisma.SubscriberWhereInput = {
    ...(q ? { email: { contains: q } } : {}),
    ...(status ? { status } : {}),
  };

  const [totalItems, subscribers] = await Promise.all([
    db.subscriber.count({ where }),
    db.subscriber.findMany({
      where,
      orderBy: { subscribedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  const exportParams = new URLSearchParams();
  if (q) exportParams.set("q", q);
  if (status) exportParams.set("status", status);

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Newsletter Subscribers</h1>
          <p className="page-sub">Email addresses collected from the website newsletter forms</p>
        </div>
        <div className="adm-page-actions">
          <a
            href={`/admin/subscribers/export${exportParams.size ? `?${exportParams}` : ""}`}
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
            placeholder="Search by email..."
            defaultValue={q}
            aria-label="Search subscribers"
          />
        </div>
        <select name="status" className="adm-select" defaultValue={status} aria-label="Filter by status">
          <option value="">All statuses</option>
          {SUBSCRIBER_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="submit" className="adm-btn adm-btn-outline">Apply</button>
      </form>

      <div className="adm-card">
        {subscribers.length === 0 ? (
          <div className="adm-empty">
            <Mail size={36} />
            <p className="empty-title">No subscribers found</p>
            <p className="empty-sub">
              {q || status
                ? "Try adjusting your search or filters."
                : "Newsletter signups from the website will appear here."}
            </p>
          </div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">Email</th>
                  <th scope="col">Status</th>
                  <th scope="col">Source</th>
                  <th scope="col">Subscribed</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((subscriber) => (
                  <tr key={subscriber.id}>
                    <td className="cell-title">{subscriber.email}</td>
                    <td><StatusBadge status={subscriber.status} /></td>
                    <td className="cell-muted">{subscriber.source ?? "—"}</td>
                    <td className="cell-muted">
                      {subscriber.subscribedAt.toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td>
                      <div className="adm-row-actions">
                        {subscriber.status === "SUBSCRIBED" && (
                          <RowActionForm
                            action={unsubscribeSubscriberAction.bind(null, subscriber.id)}
                            label="Unsubscribe"
                            icon={<UserMinus size={13} />}
                            variant="ghost"
                            confirm={{
                              title: "Unsubscribe this email?",
                              body: `${subscriber.email} will stop receiving the newsletter.`,
                              confirmLabel: "Unsubscribe",
                            }}
                          />
                        )}
                        <RowActionForm
                          action={deleteSubscriberAction.bind(null, subscriber.id)}
                          label=""
                          title="Delete subscriber"
                          icon={<Trash2 size={13} />}
                          variant="danger"
                          confirm={{
                            title: "Delete this subscriber?",
                            body: `${subscriber.email} will be permanently removed.`,
                            confirmLabel: "Delete subscriber",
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
        basePath="/admin/subscribers"
        searchParams={{ q, status }}
      />
    </>
  );
}
