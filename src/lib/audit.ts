import "server-only";
import { db } from "@/lib/db";

interface AuditEntry {
  actorId?: string | null;
  actorName?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  detail?: string | null;
}

/** Writes an audit log row. Never throws — auditing must not break the mutation. */
export async function audit(entry: AuditEntry): Promise<void> {
  try {
    await db.auditLog.create({
      data: {
        actorId: entry.actorId ?? null,
        actorName: entry.actorName ?? null,
        action: entry.action,
        entity: entry.entity,
        entityId: entry.entityId ?? null,
        detail: entry.detail ?? null,
      },
    });
  } catch (err) {
    console.error("Failed to write audit log:", err);
  }
}
