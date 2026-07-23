"use client";

import React, { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Copy, Image as ImageIcon, Loader2, Pencil, Trash2, UploadCloud } from "lucide-react";
import {
  deleteMediaAction,
  updateMediaAltAction,
  uploadMediaAction,
} from "@/lib/actions/media";
import RowActionForm from "@/components/admin/RowActionForm";
import { useToast } from "@/components/admin/toast";

export interface MediaRow {
  id: string;
  fileName: string;
  url: string;
  altText: string;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  createdAt: string;
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function MediaManager({ assets }: { assets: MediaRow[] }) {
  const router = useRouter();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [, startTransition] = useTransition();

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.set("file", file);
      const result = await uploadMediaAction(formData);
      if (result.ok) {
        showToast("success", "Image uploaded.");
        router.refresh();
      } else {
        showToast("error", result.message ?? "Upload failed.");
      }
    } catch {
      showToast("error", "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = async (url: string) => {
    try {
      const absolute = `${window.location.origin}${url.startsWith("/") ? url : `/${url}`}`;
      await navigator.clipboard.writeText(url.startsWith("http") ? url : absolute);
      showToast("success", "URL copied to clipboard.");
    } catch {
      showToast("error", "Could not copy the URL.");
    }
  };

  const editAlt = (asset: MediaRow) => {
    const next = window.prompt("Alt text for this image", asset.altText);
    if (next === null) return;
    const formData = new FormData();
    formData.set("altText", next);
    startTransition(async () => {
      const result = await updateMediaAltAction(asset.id, formData);
      if (result.ok) {
        showToast("success", "Alt text updated.");
        router.refresh();
      } else {
        showToast("error", result.message ?? "Could not update alt text.");
      }
    });
  };

  return (
    <>
      <div className="adm-card adm-card-pad" style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            className="adm-btn adm-btn-primary"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 size={15} className="adm-spin" /> : <UploadCloud size={15} />}
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <span className="adm-inline-note">
            JPEG, PNG, WebP or GIF · up to 5 MB. Files used by published content cannot be deleted.
          </span>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="adm-visually-hidden"
          aria-label="Upload image"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleUpload(file);
            e.target.value = "";
          }}
        />
      </div>

      {assets.length === 0 ? (
        <div className="adm-card">
          <div className="adm-empty">
            <ImageIcon size={36} />
            <p className="empty-title">No media yet</p>
            <p className="empty-sub">Upload images here or from the blog editor.</p>
          </div>
        </div>
      ) : (
        <div className="adm-media-grid">
          {assets.map((asset) => (
            <div key={asset.id} className="adm-media-item">
              <div className="adm-media-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset.url} alt={asset.altText || asset.fileName} loading="lazy" />
              </div>
              <div className="adm-media-meta">
                <span className="media-name" title={asset.fileName}>{asset.fileName}</span>
                <span className="media-info">
                  {formatBytes(asset.sizeBytes)}
                  {asset.width && asset.height ? ` · ${asset.width}×${asset.height}` : ""}
                  {` · ${asset.createdAt}`}
                </span>
                {asset.altText ? (
                  <span className="media-info" title={asset.altText}>alt: {asset.altText}</span>
                ) : (
                  <span className="media-info" style={{ color: "var(--adm-destructive)" }}>
                    Missing alt text
                  </span>
                )}
              </div>
              <div className="adm-media-actions">
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  onClick={() => copyUrl(asset.url)}
                  title="Copy public URL"
                >
                  <Copy size={13} /> URL
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  onClick={() => editAlt(asset)}
                  title="Edit alt text"
                >
                  <Pencil size={13} /> Alt
                </button>
                <RowActionForm
                  action={deleteMediaAction.bind(null, asset.id)}
                  label=""
                  title={`Delete ${asset.fileName}`}
                  icon={<Trash2 size={13} />}
                  variant="danger"
                  confirm={{
                    title: "Delete this file?",
                    body: `"${asset.fileName}" will be removed from the media library and disk. Deletion is blocked if published content uses it.`,
                    confirmLabel: "Delete file",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
