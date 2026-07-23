"use server";

import { revalidatePath } from "next/cache";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  certificateSchema,
  zodFieldErrors,
  type ActionResult,
} from "@/lib/validation";

function revalidateCertificates(): void {
  revalidatePath("/certifications");
}

export async function saveCertificateAction(
  id: string | null,
  input: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = certificateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  const data = parsed.data;

  let issueDate: Date | null = null;
  if (data.issueDate) {
    issueDate = new Date(data.issueDate);
    if (Number.isNaN(issueDate.getTime())) {
      return { ok: false, fieldErrors: { issueDate: "Enter a valid date." } };
    }
  }

  const record = {
    title: data.title,
    issuer: data.issuer ?? null,
    description: data.description ?? null,
    benefits: data.benefits ?? null,
    industries: data.industries ?? null,
    image: data.image ?? null,
    certificateUrl: data.certificateUrl ?? null,
    issueDate,
    displayOrder: data.displayOrder,
    isActive: data.isActive,
  };

  if (id) {
    const existing = await db.certificate.findUnique({ where: { id } });
    if (!existing) return { ok: false, message: "Certificate not found." };
    await db.certificate.update({ where: { id }, data: record });
  } else {
    await db.certificate.create({ data: record });
  }

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: id ? "CERTIFICATE_UPDATE" : "CERTIFICATE_CREATE",
    entity: "Certificate",
    entityId: id,
    detail: data.title,
  });
  revalidateCertificates();
  return { ok: true, message: id ? "Certificate updated." : "Certificate created." };
}

export async function toggleCertificateAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const cert = await db.certificate.findUnique({ where: { id } });
  if (!cert) return { ok: false, message: "Certificate not found." };
  await db.certificate.update({ where: { id }, data: { isActive: !cert.isActive } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: cert.isActive ? "CERTIFICATE_DEACTIVATE" : "CERTIFICATE_ACTIVATE",
    entity: "Certificate",
    entityId: id,
    detail: cert.title,
  });
  revalidateCertificates();
  return { ok: true, message: cert.isActive ? "Certificate deactivated." : "Certificate activated." };
}

export async function moveCertificateAction(
  id: string,
  direction: "up" | "down"
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const all = await db.certificate.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
  const index = all.findIndex((c) => c.id === id);
  if (index === -1) return { ok: false, message: "Certificate not found." };
  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (swapWith < 0 || swapWith >= all.length) {
    return { ok: false, message: "Already at the edge of the list." };
  }

  // Normalise orders to index positions, then swap the two entries.
  const updates = all.map((c, i) => {
    let order = i;
    if (i === index) order = swapWith;
    if (i === swapWith) order = index;
    return db.certificate.update({ where: { id: c.id }, data: { displayOrder: order } });
  });
  await db.$transaction(updates);

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "CERTIFICATE_REORDER",
    entity: "Certificate",
    entityId: id,
  });
  revalidateCertificates();
  return { ok: true, message: "Order updated." };
}

export async function deleteCertificateAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const cert = await db.certificate.findUnique({ where: { id } });
  if (!cert) return { ok: false, message: "Certificate not found." };
  await db.certificate.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "CERTIFICATE_DELETE",
    entity: "Certificate",
    entityId: id,
    detail: cert.title,
  });
  revalidateCertificates();
  return { ok: true, message: "Certificate deleted." };
}
