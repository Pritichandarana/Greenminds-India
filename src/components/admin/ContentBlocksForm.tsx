"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { saveContentBlocksAction } from "@/lib/actions/settings";
import { useToast } from "@/components/admin/toast";
import type { ActionResult } from "@/lib/validation";

export interface ContentBlocksValues {
  heroHeading: string;
  heroSubheading: string;
  heroCtaLabel: string;
  heroCtaUrl: string;
  certificateSectionHeading: string;
  trustStats: { label: string; value: string }[];
}

export default function ContentBlocksForm({ initial }: { initial: ContentBlocksValues }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  const updateStat = (index: number, key: "label" | "value", value: string) => {
    setForm((prev) => ({
      ...prev,
      trustStats: prev.trustStats.map((s, i) => (i === index ? { ...s, [key]: value } : s)),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const result: ActionResult = await saveContentBlocksAction(form);
        if (result.ok) {
          setErrors({});
          showToast("success", result.message ?? "Content saved.");
          router.refresh();
        } else {
          setErrors(result.fieldErrors ?? {});
          showToast("error", result.message ?? "Could not save content.");
        }
      } catch {
        showToast("error", "Could not save content.");
      }
    });
  };

  const textField = (
    key: keyof Omit<ContentBlocksValues, "trustStats">,
    label: string,
    textarea = false
  ) => (
    <div className="adm-field">
      <label htmlFor={`cb-${key}`}>
        {label} <span className="req" aria-hidden>*</span>
      </label>
      {textarea ? (
        <textarea
          id={`cb-${key}`}
          className="adm-textarea"
          rows={2}
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          required
          aria-invalid={Boolean(errors[key])}
        />
      ) : (
        <input
          id={`cb-${key}`}
          className="adm-input"
          value={form[key]}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
          required
          aria-invalid={Boolean(errors[key])}
        />
      )}
      {errors[key] && <span className="adm-field-error">{errors[key]}</span>}
    </div>
  );

  return (
    <form className="adm-card adm-card-pad adm-form" onSubmit={handleSubmit} noValidate style={{ maxWidth: 720 }}>
      <h2 className="adm-card-title">Homepage hero</h2>
      {textField("heroHeading", "Hero heading")}
      {textField("heroSubheading", "Hero subheading", true)}
      <div className="adm-form-grid">
        {textField("heroCtaLabel", "CTA label")}
        {textField("heroCtaUrl", "CTA link")}
      </div>

      <h2 className="adm-card-title" style={{ marginTop: 10 }}>Trust statistics</h2>
      <p className="adm-inline-note">
        Shown as proof points (e.g. “250+ Projects Delivered”). Between 1 and 8 entries.
      </p>
      {form.trustStats.map((stat, index) => (
        <div key={index} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <div className="adm-field" style={{ width: 120 }}>
            <label htmlFor={`stat-value-${index}`} className="adm-visually-hidden">
              Statistic {index + 1} value
            </label>
            <input
              id={`stat-value-${index}`}
              className="adm-input"
              value={stat.value}
              placeholder="250+"
              onChange={(e) => updateStat(index, "value", e.target.value)}
            />
          </div>
          <div className="adm-field" style={{ flex: 1 }}>
            <label htmlFor={`stat-label-${index}`} className="adm-visually-hidden">
              Statistic {index + 1} label
            </label>
            <input
              id={`stat-label-${index}`}
              className="adm-input"
              value={stat.label}
              placeholder="Projects Delivered"
              onChange={(e) => updateStat(index, "label", e.target.value)}
            />
          </div>
          <button
            type="button"
            className="adm-btn adm-btn-ghost adm-btn-icon"
            aria-label={`Remove statistic ${index + 1}`}
            onClick={() =>
              setForm((prev) => ({
                ...prev,
                trustStats: prev.trustStats.filter((_, i) => i !== index),
              }))
            }
            disabled={form.trustStats.length <= 1}
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      {errors.trustStats && <span className="adm-field-error">{errors.trustStats}</span>}
      <div>
        <button
          type="button"
          className="adm-btn adm-btn-outline adm-btn-sm"
          onClick={() =>
            setForm((prev) => ({
              ...prev,
              trustStats: [...prev.trustStats, { label: "", value: "" }],
            }))
          }
          disabled={form.trustStats.length >= 8}
        >
          <Plus size={13} /> Add statistic
        </button>
      </div>

      <h2 className="adm-card-title" style={{ marginTop: 10 }}>Certificates section</h2>
      {textField("certificateSectionHeading", "Section heading")}

      <div>
        <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <Save size={15} />}
          Save Content
        </button>
      </div>
    </form>
  );
}
