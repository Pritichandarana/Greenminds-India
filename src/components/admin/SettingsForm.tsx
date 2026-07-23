"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { saveSiteSettingsAction } from "@/lib/actions/settings";
import { useToast } from "@/components/admin/toast";
import type { ActionResult } from "@/lib/validation";

export interface SettingsFormValues {
  siteName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  socialInstagram: string;
  socialFacebook: string;
  socialLinkedin: string;
  socialWhatsapp: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  seoDefaultOgImage: string;
  headerCtaLabel: string;
  headerCtaUrl: string;
  footerCopyright: string;
}

const FIELDS: {
  key: keyof SettingsFormValues;
  label: string;
  required?: boolean;
  textarea?: boolean;
  type?: string;
  section?: string;
}[] = [
  { key: "siteName", label: "Site name", required: true, section: "General" },
  { key: "contactEmail", label: "Contact email", required: true, type: "email" },
  { key: "contactPhone", label: "Contact phone", required: true },
  { key: "address", label: "Address", required: true, textarea: true },
  { key: "socialInstagram", label: "Instagram URL", section: "Social links" },
  { key: "socialFacebook", label: "Facebook URL" },
  { key: "socialLinkedin", label: "LinkedIn URL" },
  { key: "socialWhatsapp", label: "WhatsApp URL" },
  { key: "seoDefaultTitle", label: "Default SEO title", required: true, section: "SEO defaults" },
  { key: "seoDefaultDescription", label: "Default SEO description", required: true, textarea: true },
  { key: "seoDefaultOgImage", label: "Default Open Graph image URL" },
  { key: "headerCtaLabel", label: "Header CTA label", required: true, section: "Header & footer" },
  { key: "headerCtaUrl", label: "Header CTA URL", required: true },
  { key: "footerCopyright", label: "Footer copyright text", required: true },
];

export default function SettingsForm({ initial }: { initial: SettingsFormValues }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const result: ActionResult = await saveSiteSettingsAction(form);
        if (result.ok) {
          setErrors({});
          showToast("success", result.message ?? "Settings saved.");
          router.refresh();
        } else {
          setErrors(result.fieldErrors ?? {});
          showToast("error", result.message ?? "Could not save settings.");
        }
      } catch {
        showToast("error", "Could not save settings.");
      }
    });
  };

  return (
    <form className="adm-card adm-card-pad adm-form" onSubmit={handleSubmit} noValidate style={{ maxWidth: 720 }}>
      {FIELDS.map((field) => (
        <React.Fragment key={field.key}>
          {field.section && (
            <h2 className="adm-card-title" style={{ marginTop: field.section === "General" ? 0 : 10 }}>
              {field.section}
            </h2>
          )}
          <div className="adm-field">
            <label htmlFor={`set-${field.key}`}>
              {field.label}{" "}
              {field.required && <span className="req" aria-hidden>*</span>}
            </label>
            {field.textarea ? (
              <textarea
                id={`set-${field.key}`}
                className="adm-textarea"
                rows={2}
                value={form[field.key]}
                onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                required={field.required}
                aria-invalid={Boolean(errors[field.key])}
                aria-describedby={errors[field.key] ? `set-${field.key}-error` : undefined}
              />
            ) : (
              <input
                id={`set-${field.key}`}
                className="adm-input"
                type={field.type ?? "text"}
                value={form[field.key]}
                onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                required={field.required}
                aria-invalid={Boolean(errors[field.key])}
                aria-describedby={errors[field.key] ? `set-${field.key}-error` : undefined}
              />
            )}
            {errors[field.key] && (
              <span className="adm-field-error" id={`set-${field.key}-error`}>
                {errors[field.key]}
              </span>
            )}
          </div>
        </React.Fragment>
      ))}
      <div>
        <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <Save size={15} />}
          Save Settings
        </button>
      </div>
    </form>
  );
}
