"use client";

import React, { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Award,
  Loader2,
  Pencil,
  Plus,
  Power,
  Save,
  Trash2,
  UploadCloud,
} from "lucide-react";
import {
  deleteCertificateAction,
  moveCertificateAction,
  saveCertificateAction,
  toggleCertificateAction,
} from "@/lib/actions/certificates";
import { uploadMediaAction } from "@/lib/actions/media";
import RowActionForm from "@/components/admin/RowActionForm";
import { useToast } from "@/components/admin/toast";
import type { ActionResult } from "@/lib/validation";

export interface CertificateRow {
  id: string;
  title: string;
  issuer: string;
  description: string;
  benefits: string;
  industries: string;
  image: string;
  certificateUrl: string;
  issueDate: string;
  displayOrder: number;
  isActive: boolean;
}

const EMPTY: CertificateRow = {
  id: "",
  title: "",
  issuer: "",
  description: "",
  benefits: "",
  industries: "",
  image: "",
  certificateUrl: "",
  issueDate: "",
  displayOrder: 0,
  isActive: true,
};

export default function CertificatesManager({ certificates }: { certificates: CertificateRow[] }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<CertificateRow | null>(null);
  const [form, setForm] = useState<CertificateRow>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset the form when a different certificate is selected for editing.
  const [prevEditing, setPrevEditing] = useState(editing);
  if (editing !== prevEditing) {
    setPrevEditing(editing);
    setForm(editing ?? EMPTY);
    setErrors({});
  }

  const update = <K extends keyof CertificateRow>(key: K, value: CertificateRow[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.set("file", file);
      formData.set("altText", form.title);
      const result = await uploadMediaAction(formData);
      if (result.ok && result.url) {
        update("image", result.url);
        showToast("success", "Image uploaded.");
      } else {
        showToast("error", result.message ?? "Upload failed.");
      }
    } catch {
      showToast("error", "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const result: ActionResult = await saveCertificateAction(editing?.id || null, {
          title: form.title,
          issuer: form.issuer,
          description: form.description,
          benefits: form.benefits,
          industries: form.industries,
          image: form.image,
          certificateUrl: form.certificateUrl,
          issueDate: form.issueDate,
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
        showToast("error", "Could not save the certificate.");
      }
    });
  };

  return (
    <div className="adm-two-col">
      <div className="adm-card">
        {certificates.length === 0 ? (
          <div className="adm-empty">
            <Award size={36} />
            <p className="empty-title">No certificates yet</p>
            <p className="empty-sub">Add certificates using the form on this page.</p>
          </div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Certificate</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {certificates.map((cert, idx) => (
                  <tr key={cert.id}>
                    <td>
                      <div className="adm-row-actions" style={{ flexWrap: "nowrap" }}>
                        <span className="cell-muted" style={{ minWidth: 18 }}>{idx + 1}</span>
                        <RowActionForm
                          action={moveCertificateAction.bind(null, cert.id, "up")}
                          label=""
                          title={`Move ${cert.title} up`}
                          icon={<ArrowUp size={13} />}
                          variant="ghost"
                        />
                        <RowActionForm
                          action={moveCertificateAction.bind(null, cert.id, "down")}
                          label=""
                          title={`Move ${cert.title} down`}
                          icon={<ArrowDown size={13} />}
                          variant="ghost"
                        />
                      </div>
                    </td>
                    <td className="cell-title">
                      <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {cert.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={cert.image}
                            alt=""
                            aria-hidden
                            style={{
                              width: 44,
                              height: 30,
                              objectFit: "contain",
                              borderRadius: 6,
                              border: "1px solid var(--adm-border)",
                              background: "#fff",
                            }}
                          />
                        )}
                        {cert.title}
                      </span>
                      {cert.issuer && (
                        <span className="cell-muted" style={{ display: "block" }}>{cert.issuer}</span>
                      )}
                    </td>
                    <td>
                      <span className={`adm-badge ${cert.isActive ? "adm-badge-green" : "adm-badge-gray"}`}>
                        {cert.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="adm-row-actions">
                        <button
                          type="button"
                          className="adm-btn adm-btn-outline adm-btn-sm"
                          onClick={() => setEditing(cert)}
                        >
                          <Pencil size={13} /> Edit
                        </button>
                        <RowActionForm
                          action={toggleCertificateAction.bind(null, cert.id)}
                          label={cert.isActive ? "Deactivate" : "Activate"}
                          icon={<Power size={13} />}
                          variant="ghost"
                        />
                        <RowActionForm
                          action={deleteCertificateAction.bind(null, cert.id)}
                          label=""
                          title={`Delete ${cert.title}`}
                          icon={<Trash2 size={13} />}
                          variant="danger"
                          confirm={{
                            title: "Delete this certificate?",
                            body: `"${cert.title}" will be removed from the admin and the public certifications page.`,
                            confirmLabel: "Delete certificate",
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
          {editing ? `Edit: ${editing.title}` : "Add Certificate"}
        </h2>

        <div className="adm-field">
          <label htmlFor="cert-title">
            Title <span className="req" aria-hidden>*</span>
          </label>
          <input
            id="cert-title"
            className="adm-input"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            required
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title && <span className="adm-field-error">{errors.title}</span>}
        </div>
        <div className="adm-field">
          <label htmlFor="cert-issuer">Issuer</label>
          <input
            id="cert-issuer"
            className="adm-input"
            value={form.issuer}
            onChange={(e) => update("issuer", e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label htmlFor="cert-desc">Description</label>
          <textarea
            id="cert-desc"
            className="adm-textarea"
            rows={3}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label htmlFor="cert-benefits">Advantage / Benefits</label>
          <textarea
            id="cert-benefits"
            className="adm-textarea"
            rows={2}
            value={form.benefits}
            onChange={(e) => update("benefits", e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label htmlFor="cert-industries">Key sectors</label>
          <input
            id="cert-industries"
            className="adm-input"
            value={form.industries}
            onChange={(e) => update("industries", e.target.value)}
            placeholder="e.g. Manufacturing, Chemicals, Textiles"
          />
        </div>
        <div className="adm-field">
          <label htmlFor="cert-image">Image</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              id="cert-image"
              className="adm-input"
              value={form.image}
              onChange={(e) => update("image", e.target.value)}
              placeholder="/images/... or /uploads/..."
              aria-invalid={Boolean(errors.image)}
            />
            <button
              type="button"
              className="adm-btn adm-btn-outline adm-btn-icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              aria-label="Upload certificate image"
            >
              {uploading ? <Loader2 size={15} className="adm-spin" /> : <UploadCloud size={15} />}
            </button>
          </div>
          {errors.image && <span className="adm-field-error">{errors.image}</span>}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="adm-visually-hidden"
            aria-label="Upload certificate image file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleImageUpload(file);
              e.target.value = "";
            }}
          />
        </div>
        <div className="adm-field">
          <label htmlFor="cert-url">Link URL</label>
          <input
            id="cert-url"
            className="adm-input"
            value={form.certificateUrl}
            onChange={(e) => update("certificateUrl", e.target.value)}
            placeholder="/services/... or https://..."
            aria-invalid={Boolean(errors.certificateUrl)}
          />
          {errors.certificateUrl && (
            <span className="adm-field-error">{errors.certificateUrl}</span>
          )}
        </div>
        <div className="adm-form-grid">
          <div className="adm-field">
            <label htmlFor="cert-date">Issue date</label>
            <input
              id="cert-date"
              className="adm-input"
              type="date"
              value={form.issueDate}
              onChange={(e) => update("issueDate", e.target.value)}
              aria-invalid={Boolean(errors.issueDate)}
            />
            {errors.issueDate && <span className="adm-field-error">{errors.issueDate}</span>}
          </div>
          <div className="adm-field">
            <label htmlFor="cert-order">Display order</label>
            <input
              id="cert-order"
              className="adm-input"
              type="number"
              min={0}
              value={form.displayOrder}
              onChange={(e) => update("displayOrder", Number(e.target.value))}
            />
          </div>
        </div>
        <div className="adm-checkbox-row">
          <input
            id="cert-active"
            type="checkbox"
            checked={form.isActive}
            onChange={(e) => update("isActive", e.target.checked)}
          />
          <label htmlFor="cert-active">Visible on the public website</label>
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
            {editing ? "Update Certificate" : "Add Certificate"}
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
