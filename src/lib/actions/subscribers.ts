"use server";

import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ActionResult } from "@/lib/validation";

export async function unsubscribeSubscriberAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const subscriber = await db.subscriber.findUnique({ where: { id } });
  if (!subscriber) return { ok: false, message: "Subscriber not found." };
  if (subscriber.status === "UNSUBSCRIBED") {
    return { ok: false, message: "Already unsubscribed." };
  }
  await db.subscriber.update({
    where: { id },
    data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() },
  });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "SUBSCRIBER_UNSUBSCRIBE",
    entity: "Subscriber",
    entityId: id,
    detail: subscriber.email,
  });
  return { ok: true, message: "Subscriber unsubscribed." };
}

export async function deleteSubscriberAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const subscriber = await db.subscriber.findUnique({ where: { id } });
  if (!subscriber) return { ok: false, message: "Subscriber not found." };
  await db.subscriber.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "SUBSCRIBER_DELETE",
    entity: "Subscriber",
    entityId: id,
    detail: subscriber.email,
  });
  return { ok: true, message: "Subscriber deleted." };
}
