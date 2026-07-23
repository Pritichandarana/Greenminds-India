"use server";

import { headers } from "next/headers";
import { db } from "@/lib/db";
import { isRateLimited } from "@/lib/rate-limit";
import {
  enquirySchema,
  subscribeSchema,
  zodFieldErrors,
  type ActionResult,
} from "@/lib/validation";

async function clientKey(prefix: string): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  return `${prefix}:${ip}`;
}

/** Public contact form → Enquiry record. */
export async function submitEnquiryAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (isRateLimited(await clientKey("enquiry"), 5, 10 * 60 * 1000)) {
    return {
      ok: false,
      message: "Too many submissions. Please wait a few minutes and try again.",
    };
  }

  const parsed = enquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? undefined,
    company: formData.get("company") ?? undefined,
    subject: formData.get("subject") ?? undefined,
    message: formData.get("message"),
    sourcePage: formData.get("sourcePage") ?? undefined,
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  const data = parsed.data;

  await db.enquiry.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      company: data.company ?? null,
      subject: data.subject ?? null,
      message: data.message,
      sourcePage: data.sourcePage ?? null,
    },
  });
  return {
    ok: true,
    message: "Your consultation request has been received. We will contact you within 24 hours.",
  };
}

/** Public newsletter form → Subscriber record. */
export async function subscribeNewsletterAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (isRateLimited(await clientKey("subscribe"), 5, 10 * 60 * 1000)) {
    return {
      ok: false,
      message: "Too many attempts. Please wait a few minutes and try again.",
    };
  }

  const parsed = subscribeSchema.safeParse({
    email: formData.get("email"),
    source: formData.get("source") ?? undefined,
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: "Enter a valid email address.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }

  const { email, source } = parsed.data;
  const existing = await db.subscriber.findUnique({ where: { email } });
  if (existing) {
    if (existing.status !== "SUBSCRIBED") {
      await db.subscriber.update({
        where: { id: existing.id },
        data: { status: "SUBSCRIBED", unsubscribedAt: null, subscribedAt: new Date() },
      });
    }
    return { ok: true, message: "You are subscribed to the Green Minds India briefing." };
  }

  await db.subscriber.create({
    data: { email, source: source ?? null },
  });
  return { ok: true, message: "You are subscribed to the Green Minds India briefing." };
}
