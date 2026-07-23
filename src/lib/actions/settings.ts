"use server";

import { revalidatePath } from "next/cache";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { saveSettings } from "@/lib/settings";
import {
  contentBlocksSchema,
  settingsSchema,
  zodFieldErrors,
  type ActionResult,
} from "@/lib/validation";

export async function saveSiteSettingsAction(input: unknown): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  const data = parsed.data;

  await saveSettings({
    siteName: data.siteName,
    contactEmail: data.contactEmail,
    contactPhone: data.contactPhone,
    address: data.address,
    socialInstagram: data.socialInstagram ?? "",
    socialFacebook: data.socialFacebook ?? "",
    socialLinkedin: data.socialLinkedin ?? "",
    socialWhatsapp: data.socialWhatsapp ?? "",
    seoDefaultTitle: data.seoDefaultTitle,
    seoDefaultDescription: data.seoDefaultDescription,
    seoDefaultOgImage: data.seoDefaultOgImage ?? "",
    headerCtaLabel: data.headerCtaLabel,
    headerCtaUrl: data.headerCtaUrl,
    footerCopyright: data.footerCopyright,
  });

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "SETTINGS_UPDATE",
    entity: "SiteSetting",
    detail: "Site settings saved",
  });
  revalidatePath("/");
  return { ok: true, message: "Site settings saved." };
}

export async function saveContentBlocksAction(input: unknown): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = contentBlocksSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  const data = parsed.data;

  await saveSettings({
    heroHeading: data.heroHeading,
    heroSubheading: data.heroSubheading,
    heroCtaLabel: data.heroCtaLabel,
    heroCtaUrl: data.heroCtaUrl,
    certificateSectionHeading: data.certificateSectionHeading,
    trustStats: JSON.stringify(data.trustStats),
  });

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "CONTENT_UPDATE",
    entity: "SiteSetting",
    detail: "Homepage content blocks saved",
  });
  revalidatePath("/");
  revalidatePath("/certifications");
  return { ok: true, message: "Page content saved." };
}
