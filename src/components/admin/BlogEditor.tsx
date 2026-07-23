"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, Loader2, Save, UploadCloud, X } from "lucide-react";
import { saveBlogPostAction } from "@/lib/actions/blogs";
import { uploadMediaAction } from "@/lib/actions/media";
import { slugify } from "@/lib/slug";
import { BLOG_STATUSES, type ActionResult } from "@/lib/validation";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { useToast } from "@/components/admin/toast";

export interface BlogEditorCategory {
  id: string;
  name: string;
}

export interface BlogEditorInitial {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  featuredImageAlt: string;
  categoryId: string;
  tags: string[];
  status: string;
  scheduledAt: string;
  readTime: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogImage: string;
  isFeatured: boolean;
  authorName: string;
  authorRole: string;
}

interface BlogEditorProps {
  initial: BlogEditorInitial;
  categories: BlogEditorCategory[];
  allTags: string[];
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="adm-field">
      <label htmlFor={id}>
        {label} {required && <span className="req" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && (
        <span className="adm-field-error" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}

export default function BlogEditor({ initial, categories, allTags }: BlogEditorProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [form, setForm] = useState<BlogEditorInitial>(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [dirty, setDirty] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const update = useCallback(<K extends keyof BlogEditorInitial>(key: K, value: BlogEditorInitial[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  }, []);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty && !saving) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty, saving]);

  const addTag = useCallback(
    (raw: string) => {
      const value = raw.trim().replace(/,+$/, "");
      if (!value) return;
      setForm((prev) =>
        prev.tags.some((t) => t.toLowerCase() === value.toLowerCase())
          ? prev
          : { ...prev, tags: [...prev.tags, value] }
      );
      setTagInput("");
      setDirty(true);
    },
    []
  );

  const removeTag = useCallback((tag: string) => {
    setForm((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));
    setDirty(true);
  }, []);

  const handleCoverUpload = useCallback(
    async (file: File) => {
      setUploadingCover(true);
      try {
        const formData = new FormData();
        formData.set("file", file);
        formData.set("altText", form.featuredImageAlt);
        const result = await uploadMediaAction(formData);
        if (result.ok && result.url) {
          update("featuredImage", result.url);
          showToast("success", "Featured image uploaded.");
        } else {
          showToast("error", result.message ?? "Upload failed.");
        }
      } catch {
        showToast("error", "Upload failed. Please try again.");
      } finally {
        setUploadingCover(false);
      }
    },
    [form.featuredImageAlt, showToast, update]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (saving) return;
      setSaving(true);
      setErrors({});
      try {
        const payload = {
          title: form.title,
          slug: form.slug,
          excerpt: form.excerpt,
          content: form.content,
          featuredImage: form.featuredImage,
          featuredImageAlt: form.featuredImageAlt,
          categoryId: form.categoryId,
          tags: form.tags,
          status: form.status,
          scheduledAt: form.scheduledAt,
          readTime: form.readTime,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          canonicalUrl: form.canonicalUrl,
          ogImage: form.ogImage,
          isFeatured: form.isFeatured,
          authorName: form.authorName,
          authorRole: form.authorRole,
        };
        const result: ActionResult = await saveBlogPostAction(form.id, payload);
        if (result.ok) {
          setDirty(false);
          showToast("success", result.message ?? "Saved.");
          if (!form.id && result.redirectTo) {
            router.push(result.redirectTo);
          } else {
            router.refresh();
          }
        } else {
          setErrors(result.fieldErrors ?? {});
          showToast("error", result.message ?? "Could not save the post.");
        }
      } catch {
        showToast("error", "Could not save the post. Please try again.");
      } finally {
        setSaving(false);
      }
    },
    [form, router, saving, showToast]
  );

  const seoTitleLength = (form.seoTitle || form.title).length;
  const seoDescLength = (form.seoDescription || form.excerpt).length;
  const statusOptions = useMemo(() => BLOG_STATUSES, []);

  return (
    <form onSubmit={handleSubmit} className="adm-form" noValidate>
      <div className="adm-page-head">
        <div>
          <h1>{form.id ? "Edit Blog Post" : "New Blog Post"}</h1>
          {dirty && <p className="page-sub" role="status">Unsaved changes</p>}
        </div>
        <div className="adm-page-actions">
          <Link href="/admin/blogs" className="adm-btn adm-btn-ghost">
            <ArrowLeft size={15} /> Back
          </Link>
          {form.id && (
            <Link href={`/admin/blogs/${form.id}/preview`} className="adm-btn adm-btn-outline">
              <Eye size={15} /> Preview
            </Link>
          )}
          <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
            {saving ? <Loader2 size={15} className="adm-spin" /> : <Save size={15} />}
            {saving ? "Saving..." : "Save Post"}
          </button>
        </div>
      </div>

      <div className="adm-two-col">
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="adm-card adm-card-pad">
            <div className="adm-form-grid">
              <div className="span-2">
                <Field id="post-title" label="Title" required error={errors.title}>
                  <input
                    id="post-title"
                    className="adm-input"
                    value={form.title}
                    onChange={(e) => {
                      update("title", e.target.value);
                      if (!slugTouched) update("slug", slugify(e.target.value));
                    }}
                    aria-invalid={Boolean(errors.title)}
                    aria-describedby={errors.title ? "post-title-error" : undefined}
                    required
                  />
                </Field>
              </div>
              <div className="span-2">
                <Field
                  id="post-slug"
                  label="Slug"
                  required
                  error={errors.slug}
                  hint="Public URL: /blog/<slug>. Auto-generated from the title, editable."
                >
                  <input
                    id="post-slug"
                    className="adm-input"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      update("slug", slugify(e.target.value));
                    }}
                    aria-invalid={Boolean(errors.slug)}
                    aria-describedby={errors.slug ? "post-slug-error" : undefined}
                    required
                  />
                </Field>
              </div>
              <div className="span-2">
                <Field id="post-excerpt" label="Excerpt" required error={errors.excerpt}>
                  <textarea
                    id="post-excerpt"
                    className="adm-textarea"
                    rows={3}
                    value={form.excerpt}
                    onChange={(e) => update("excerpt", e.target.value)}
                    aria-invalid={Boolean(errors.excerpt)}
                    aria-describedby={errors.excerpt ? "post-excerpt-error" : undefined}
                    required
                  />
                </Field>
              </div>
            </div>
          </div>

          <div className="adm-card adm-card-pad">
            <h2 className="adm-card-title">Content</h2>
            <RichTextEditor
              initialHtml={initial.content}
              onChange={(html) => update("content", html)}
              ariaLabel="Blog article content"
            />
            {errors.content && <span className="adm-field-error">{errors.content}</span>}
          </div>

          <div className="adm-card adm-card-pad">
            <h2 className="adm-card-title">SEO</h2>
            <div className="adm-form-grid">
              <div className="span-2">
                <Field
                  id="post-seo-title"
                  label="SEO Title"
                  error={errors.seoTitle}
                  hint={`${seoTitleLength}/60 characters recommended. Falls back to the post title.`}
                >
                  <input
                    id="post-seo-title"
                    className="adm-input"
                    value={form.seoTitle}
                    onChange={(e) => update("seoTitle", e.target.value)}
                  />
                </Field>
              </div>
              <div className="span-2">
                <Field
                  id="post-seo-desc"
                  label="Meta Description"
                  error={errors.seoDescription}
                  hint={`${seoDescLength}/160 characters recommended. Falls back to the excerpt.`}
                >
                  <textarea
                    id="post-seo-desc"
                    className="adm-textarea"
                    rows={2}
                    value={form.seoDescription}
                    onChange={(e) => update("seoDescription", e.target.value)}
                  />
                </Field>
              </div>
              <Field id="post-canonical" label="Canonical URL" error={errors.canonicalUrl}>
                <input
                  id="post-canonical"
                  className="adm-input"
                  value={form.canonicalUrl}
                  onChange={(e) => update("canonicalUrl", e.target.value)}
                  placeholder="https://..."
                  aria-invalid={Boolean(errors.canonicalUrl)}
                />
              </Field>
              <Field id="post-og" label="Open Graph Image URL" error={errors.ogImage}>
                <input
                  id="post-og"
                  className="adm-input"
                  value={form.ogImage}
                  onChange={(e) => update("ogImage", e.target.value)}
                  placeholder="/uploads/... or https://..."
                  aria-invalid={Boolean(errors.ogImage)}
                />
              </Field>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="adm-card adm-card-pad">
            <h2 className="adm-card-title">Publishing</h2>
            <div className="adm-form">
              <Field id="post-status" label="Status" required error={errors.status}>
                <select
                  id="post-status"
                  className="adm-select"
                  value={form.status}
                  onChange={(e) => update("status", e.target.value)}
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>
                  ))}
                </select>
              </Field>
              {form.status === "SCHEDULED" && (
                <Field
                  id="post-scheduled"
                  label="Publish at"
                  required
                  error={errors.scheduledAt}
                  hint="The post appears publicly after this date and time."
                >
                  <input
                    id="post-scheduled"
                    className="adm-input"
                    type="datetime-local"
                    value={form.scheduledAt}
                    onChange={(e) => update("scheduledAt", e.target.value)}
                    aria-invalid={Boolean(errors.scheduledAt)}
                  />
                </Field>
              )}
              <div className="adm-checkbox-row">
                <input
                  id="post-featured"
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => update("isFeatured", e.target.checked)}
                />
                <label htmlFor="post-featured">Featured post</label>
              </div>
              <Field id="post-readtime" label="Read time" error={errors.readTime}>
                <input
                  id="post-readtime"
                  className="adm-input"
                  value={form.readTime}
                  onChange={(e) => update("readTime", e.target.value)}
                  placeholder="e.g. 8 min read"
                />
              </Field>
            </div>
          </div>

          <div className="adm-card adm-card-pad">
            <h2 className="adm-card-title">Featured Image</h2>
            <div className="adm-form">
              {form.featuredImage ? (
                <div style={{ position: "relative" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.featuredImage}
                    alt={form.featuredImageAlt || "Featured image preview"}
                    style={{ width: "100%", borderRadius: 10, border: "1px solid var(--adm-border)" }}
                  />
                  <button
                    type="button"
                    className="adm-btn adm-btn-danger adm-btn-icon"
                    style={{ position: "absolute", top: 8, right: 8 }}
                    onClick={() => update("featuredImage", "")}
                    aria-label="Remove featured image"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="adm-btn adm-btn-outline"
                  onClick={() => coverInputRef.current?.click()}
                  disabled={uploadingCover}
                >
                  {uploadingCover ? (
                    <Loader2 size={15} className="adm-spin" />
                  ) : (
                    <UploadCloud size={15} />
                  )}
                  {uploadingCover ? "Uploading..." : "Upload image"}
                </button>
              )}
              <input
                ref={coverInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="adm-visually-hidden"
                aria-label="Upload featured image"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleCoverUpload(file);
                  e.target.value = "";
                }}
              />
              <Field id="post-image-url" label="Image URL" error={errors.featuredImage}>
                <input
                  id="post-image-url"
                  className="adm-input"
                  value={form.featuredImage}
                  onChange={(e) => update("featuredImage", e.target.value)}
                  placeholder="/uploads/... or https://..."
                  aria-invalid={Boolean(errors.featuredImage)}
                />
              </Field>
              <Field
                id="post-image-alt"
                label="Image alt text"
                error={errors.featuredImageAlt}
                hint="Describe the image for screen readers and SEO."
              >
                <input
                  id="post-image-alt"
                  className="adm-input"
                  value={form.featuredImageAlt}
                  onChange={(e) => update("featuredImageAlt", e.target.value)}
                />
              </Field>
            </div>
          </div>

          <div className="adm-card adm-card-pad">
            <h2 className="adm-card-title">Organisation</h2>
            <div className="adm-form">
              <Field id="post-category" label="Category" error={errors.categoryId}>
                <select
                  id="post-category"
                  className="adm-select"
                  value={form.categoryId}
                  onChange={(e) => update("categoryId", e.target.value)}
                  aria-invalid={Boolean(errors.categoryId)}
                >
                  <option value="">No category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </Field>
              <Field
                id="post-tags"
                label="Tags"
                error={errors.tags}
                hint="Type a tag and press Enter or comma to add it."
              >
                <input
                  id="post-tags"
                  className="adm-input"
                  value={tagInput}
                  list="post-tags-list"
                  onChange={(e) => {
                    if (e.target.value.endsWith(",")) {
                      addTag(e.target.value);
                    } else {
                      setTagInput(e.target.value);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(tagInput);
                    }
                  }}
                  onBlur={() => addTag(tagInput)}
                />
                <datalist id="post-tags-list">
                  {allTags.map((t) => (
                    <option key={t} value={t} />
                  ))}
                </datalist>
              </Field>
              {form.tags.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {form.tags.map((tag) => (
                    <span key={tag} className="adm-badge adm-badge-green">
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove tag ${tag}`}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "inherit",
                          display: "inline-flex",
                          padding: 0,
                        }}
                      >
                        <X size={11} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <Field id="post-author-name" label="Author name" error={errors.authorName}>
                <input
                  id="post-author-name"
                  className="adm-input"
                  value={form.authorName}
                  onChange={(e) => update("authorName", e.target.value)}
                />
              </Field>
              <Field id="post-author-role" label="Author role" error={errors.authorRole}>
                <input
                  id="post-author-role"
                  className="adm-input"
                  value={form.authorRole}
                  onChange={(e) => update("authorRole", e.target.value)}
                  placeholder="e.g. Senior ESG Consultant"
                />
              </Field>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
