import { ScrollText, Search } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import Pagination from "@/components/admin/Pagination";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 30;

export default async function AdminAuditLogsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; entity?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const entity = params.entity ?? "";
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);

  const where: Prisma.AuditLogWhereInput = {
    ...(q
      ? {
          OR: [
            { action: { contains: q } },
            { detail: { contains: q } },
            { actorName: { contains: q } },
          ],
        }
      : {}),
    ...(entity ? { entity } : {}),
  };

  const [totalItems, logs, entities] = await Promise.all([
    db.auditLog.count({ where }),
    db.auditLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.auditLog.findMany({ distinct: ["entity"], select: { entity: true } }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Audit Logs</h1>
          <p className="page-sub">
            Record of logins, publishes, deletions, settings and password changes
          </p>
        </div>
      </div>

      <form className="adm-filterbar" method="get" role="search">
        <div className="filter-search">
          <Search size={15} aria-hidden />
          <input
            type="search"
            name="q"
            className="adm-input"
            placeholder="Search action, detail or admin..."
            defaultValue={q}
            aria-label="Search audit logs"
          />
        </div>
        <select name="entity" className="adm-select" defaultValue={entity} aria-label="Filter by entity">
          <option value="">All entities</option>
          {entities.map((e) => (
            <option key={e.entity} value={e.entity}>{e.entity}</option>
          ))}
        </select>
        <button type="submit" className="adm-btn adm-btn-outline">Apply</button>
      </form>

      <div className="adm-card">
        {logs.length === 0 ? (
          <div className="adm-empty">
            <ScrollText size={36} />
            <p className="empty-title">No audit entries found</p>
            <p className="empty-sub">Critical admin actions are recorded here automatically.</p>
          </div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">When</th>
                  <th scope="col">Admin</th>
                  <th scope="col">Action</th>
                  <th scope="col">Entity</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className="cell-muted" style={{ whiteSpace: "nowrap" }}>
                      {log.createdAt.toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td>{log.actorName ?? "System"}</td>
                    <td>
                      <span className="adm-badge adm-badge-gray">{log.action}</span>
                    </td>
                    <td className="cell-muted">{log.entity}</td>
                    <td className="cell-muted" style={{ maxWidth: 320 }}>{log.detail ?? "—"}</td>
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
        basePath="/admin/audit-logs"
        searchParams={{ q, entity }}
      />
    </>
  );
}
