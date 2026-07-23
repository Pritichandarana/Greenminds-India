"use server";

import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  ENQUIRY_STATUSES,
  type ActionResult,
  type EnquiryStatus,
} from "@/lib/validation";
import { z } from "zod";

export async function setEnquiryStatusAction(
  id: string,
  status: EnquiryStatus
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!ENQUIRY_STATUSES.includes(status)) {
    return { ok: false, message: "Unknown status." };
  }
  const enquiry = await db.enquiry.findUnique({ where: { id } });
  if (!enquiry) return { ok: false, message: "Enquiry not found." };

  await db.enquiry.update({ where: { id }, data: { status } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: `ENQUIRY_${status}`,
    entity: "Enquiry",
    entityId: id,
    detail: `${enquiry.name} <${enquiry.email}>`,
  });
  return { ok: true, message: `Enquiry marked as ${status.replace("_", " ").toLowerCase()}.` };
}

export async function saveEnquiryNotesAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = z.string().trim().max(5000).safeParse(formData.get("notes"));
  if (!parsed.success) {
    return { ok: false, message: "Notes are too long (max 5000 characters)." };
  }
  const enquiry = await db.enquiry.findUnique({ where: { id } });
  if (!enquiry) return { ok: false, message: "Enquiry not found." };
  await db.enquiry.update({ where: { id }, data: { notes: parsed.data || null } });
  return { ok: true, message: "Internal notes saved." };
}

export async function deleteEnquiryAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const enquiry = await db.enquiry.findUnique({ where: { id } });
  if (!enquiry) return { ok: false, message: "Enquiry not found." };
  await db.enquiry.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "ENQUIRY_DELETE",
    entity: "Enquiry",
    entityId: id,
    detail: `${enquiry.name} <${enquiry.email}>`,
  });
  return { ok: true, message: "Enquiry deleted.", redirectTo: "/admin/enquiries" };
}
