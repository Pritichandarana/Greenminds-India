"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Loader2, Pencil, Plus, Power, Save, Trash2 } from "lucide-react";
import {
  deleteServiceAction,
  saveServiceAction,
  toggleServiceAction,
} from "@/lib/actions/services";
import { slugify } from "@/lib/slug";
import RowActionForm from "@/components/admin/RowActionForm";
import { useToast } from "@/components/admin/toast";
import type { ActionResult } from "@/lib/validation";

export interface ServiceRow {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  displayOrder: number;
  isActive: boolean;
}

const EMPTY: ServiceRow = {
  id: "",
  title: "",
  slug: "",
  shortDescription: "",
  content: "",
  seoTitle: "",
  seoDescription: "",
  displayOrder: 0,
  isActive: true,
};

export default function ServicesManager({ services }: { services: ServiceRow[] }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [form, setForm] = useState<ServiceRow>(EMPTY);
  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  // Reset the form when a different service is selected for editing.
  const [prevEditing, setPrevEditing] = useState(editing);
  if (editing !== prevEditing) {
    setPrevEditing(editing);
    setForm(editing ?? EMPTY);
    setSlugTouched(Boolean(editing));
    setErrors({});
  }

  const update = <K extends keyof ServiceRow>(key: K, value: ServiceRow[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const result: ActionResult = await saveServiceAction(editing?.id || null, {
          title: form.title,
          slug: form.slug,
          shortDescription: form.shortDescription,
          content: form.content,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          displayOrder: form.displayOrder,
          isActive: form.isActive,
        });
        if (result.ok) {
          showToast("success", result.message ?? "Saved.");
          setEditing(null);
          setForm(EMPTY);
          router.refresh();
        } else {
          setErrors(result.fieldErrors ?? {});
          if (result.message) showToast("error", result.message);
        }
      } catch {
        showToast("error", "Could not save the service.");
      }
    });
  };

  return (
    <div className="adm-two-col">
      <div className="adm-card">
        {services.length === 0 ? (
          <div className="adm-empty">
            <Briefcase size={36} />
            <p className="empty-title">No services yet</p>
            <p className="empty-sub">Add services using the form on this page.</p>
          </div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Order</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id}>
                    <td className="cell-title">
                      {service.title}
                      <span className="cell-muted" style={{ display: "block" }}>
                        /services/{service.slug}
                      </span>
                    </td>
                    <td className="cell-muted">{service.displayOrder}</td>
                    <td>
                      <span className={`adm-badge ${service.isActive ? "adm-badge-green" : "adm-badge-gray"}`}>
                        {service.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="adm-row-actions">
                        <button
                          type="button"
                          className="adm-btn adm-btn-outline adm-btn-sm"
                          onClick={() => setEditing(service)}
                        >
                          <Pencil size={13} /> Edit
                        </button>
                        <RowActionForm
                          action={toggleServiceAction.bind(null, service.id)}
                          label={service.isActive ? "Deactivate" : "Activate"}
                          icon={<Power size={13} />}
                          variant="ghost"
                        />
                        <RowActionForm
                          action={deleteServiceAction.bind(null, service.id)}
                          label=""
                          title={`Delete ${service.title}`}
                          icon={<Trash2 size={13} />}
                          variant="danger"
                          confirm={{
                            title: "Delete this service?",
                            body: `"${service.title}" will be permanently removed.`,
                            confirmLabel: "Delete service",
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <form className="adm-card adm-card-pad adm-form" onSubmit={handleSubmit} noValidate>
        <h2 className="adm-card-title">
          {editing ? `Edit: ${editing.title}` : "Add Service"}
        </h2>

        <div className="adm-field">
          <label htmlFor="svc-title">
            Title <span className="req" aria-hidden>*</span>
          </label>
          <input
            id="svc-title"
            className="adm-input"
            value={form.title}
            onChange={(e) => {
              update("title", e.target.value);
              if (!slugTouched) update("slug", slugify(e.target.value));
            }}
            required
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title && <span className="adm-field-error">{errors.title}</span>}
        </div>
        <div className="adm-field">
          <label htmlFor="svc-slug">
            Slug <span className="req" aria-hidden>*</span>
          </label>
          <input
            id="svc-slug"
            className="adm-input"
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              update("slug", slugify(e.target.value));
            }}
            required
            aria-invalid={Boolean(errors.slug)}
          />
          {errors.slug && <span className="adm-field-error">{errors.slug}</span>}
        </div>
        <div className="adm-field">
          <label htmlFor="svc-short">Short description</label>
          <textarea
            id="svc-short"
            className="adm-textarea"
            rows={2}
            value={form.shortDescription}
            onChange={(e) => update("shortDescription", e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label htmlFor="svc-content">Full content</label>
          <textarea
            id="svc-content"
            className="adm-textarea"
            rows={5}
            value={form.content}
            onChange={(e) => update("content", e.target.value)}
            placeholder="Detailed service description (plain text or HTML)"
          />
        </div>
        <div className="adm-form-grid">
          <div className="adm-field">
            <label htmlFor="svc-seo-title">SEO title</label>
            <input
              id="svc-seo-title"
              className="adm-input"
              value={form.seoTitle}
              onChange={(e) => update("seoTitle", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="svc-order">Display order</label>
            <input
              id="svc-order"
              className="adm-input"
              type="number"
              min={0}
              value={form.displayOrder}
              onChange={(e) => update("displayOrder", Number(e.target.value))}
            />
          </div>
        </div>
        <div className="adm-field">
          <label htmlFor="svc-seo-desc">SEO description</label>
          <textarea
            id="svc-seo-desc"
            className="adm-textarea"
            rows={2}
            value={form.seoDescription}
            onChange={(e) => update("seoDescription", e.target.value)}
          />
        </div>
        <div className="adm-checkbox-row">
          <input
            id="svc-active"
            type="checkbox"
            checked={form.isActive}
            onChange={(e) => update("isActive", e.target.checked)}
          />
          <label htmlFor="svc-active">Active</label>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
            {pending ? (
              <Loader2 size={15} className="adm-spin" />
            ) : editing ? (
              <Save size={15} />
            ) : (
              <Plus size={15} />
            )}
            {editing ? "Update Service" : "Add Service"}
          </button>
          {editing && (
            <button
              type="button"
              className="adm-btn adm-btn-ghost"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
