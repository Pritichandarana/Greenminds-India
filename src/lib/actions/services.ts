"use server";

import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { sanitizeRichText } from "@/lib/sanitize";
import {
  serviceSchema,
  zodFieldErrors,
  type ActionResult,
} from "@/lib/validation";

export async function saveServiceAction(
  id: string | null,
  input: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = serviceSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  const data = parsed.data;

  const slugTaken = await db.service.findFirst({
    where: { slug: data.slug, ...(id ? { NOT: { id } } : {}) },
    select: { id: true },
  });
  if (slugTaken) {
    return {
      ok: false,
      fieldErrors: { slug: "This slug is already used by another service." },
    };
  }

  const record = {
    title: data.title,
    slug: data.slug,
    shortDescription: data.shortDescription ?? null,
    content: data.content ? sanitizeRichText(data.content) : null,
    icon: data.icon ?? null,
    image: data.image ?? null,
    seoTitle: data.seoTitle ?? null,
    seoDescription: data.seoDescription ?? null,
    displayOrder: data.displayOrder,
    isActive: data.isActive,
  };

  if (id) {
    const existing = await db.service.findUnique({ where: { id } });
    if (!existing) return { ok: false, message: "Service not found." };
    await db.service.update({ where: { id }, data: record });
  } else {
    await db.service.create({ data: record });
  }

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: id ? "SERVICE_UPDATE" : "SERVICE_CREATE",
    entity: "Service",
    entityId: id,
    detail: data.title,
  });
  return { ok: true, message: id ? "Service updated." : "Service created." };
}

export async function toggleServiceAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const service = await db.service.findUnique({ where: { id } });
  if (!service) return { ok: false, message: "Service not found." };
  await db.service.update({ where: { id }, data: { isActive: !service.isActive } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: service.isActive ? "SERVICE_DEACTIVATE" : "SERVICE_ACTIVATE",
    entity: "Service",
    entityId: id,
    detail: service.title,
  });
  return { ok: true, message: service.isActive ? "Service deactivated." : "Service activated." };
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const service = await db.service.findUnique({ where: { id } });
  if (!service) return { ok: false, message: "Service not found." };
  await db.service.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "SERVICE_DELETE",
    entity: "Service",
    entityId: id,
    detail: service.title,
  });
  return { ok: true, message: "Service deleted." };
}
