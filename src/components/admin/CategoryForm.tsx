"use client";

import React, { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save } from "lucide-react";
import { saveCategoryAction } from "@/lib/actions/categories";
import { slugify } from "@/lib/slug";
import type { ActionResult } from "@/lib/validation";
import { useToast } from "@/components/admin/toast";

export interface CategoryFormValue {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export default function CategoryForm({
  editing,
  onDone,
}: {
  editing: CategoryFormValue | null;
  onDone?: () => void;
}) {
  const router = useRouter();
  const { showToast } = useToast();
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [name, setName] = useState(editing?.name ?? "");
  const [slug, setSlug] = useState(editing?.slug ?? "");
  const [description, setDescription] = useState(editing?.description ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(editing));
  const formRef = useRef<HTMLFormElement>(null);

  // Reset the form when a different category is selected for editing.
  // Adjusting state during render (rather than in an effect) avoids an
  // extra commit — see https://react.dev/learn/you-might-not-need-an-effect
  const [prevEditing, setPrevEditing] = useState(editing);
  if (editing !== prevEditing) {
    setPrevEditing(editing);
    setName(editing?.name ?? "");
    setSlug(editing?.slug ?? "");
    setDescription(editing?.description ?? "");
    setSlugTouched(Boolean(editing));
    setErrors({});
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.set("name", name);
    formData.set("slug", slug);
    formData.set("description", description);
    startTransition(async () => {
      try {
        const result: ActionResult = await saveCategoryAction(
          editing?.id ?? null,
          null,
          formData
        );
        if (result.ok) {
          showToast("success", result.message ?? "Saved.");
          setErrors({});
          if (!editing) {
            setName("");
            setSlug("");
            setDescription("");
            setSlugTouched(false);
          }
          onDone?.();
          router.refresh();
        } else {
          setErrors(result.fieldErrors ?? {});
          if (result.message) showToast("error", result.message);
        }
      } catch {
        showToast("error", "Could not save the category.");
      }
    });
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="adm-form" noValidate>
      <div className="adm-field">
        <label htmlFor="cat-name">
          Name <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="cat-name"
          className="adm-input"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "cat-name-error" : undefined}
        />
        {errors.name && (
          <span className="adm-field-error" id="cat-name-error">{errors.name}</span>
        )}
      </div>
      <div className="adm-field">
        <label htmlFor="cat-slug">
          Slug <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="cat-slug"
          className="adm-input"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(slugify(e.target.value));
          }}
          required
          aria-invalid={Boolean(errors.slug)}
          aria-describedby={errors.slug ? "cat-slug-error" : undefined}
        />
        {errors.slug && (
          <span className="adm-field-error" id="cat-slug-error">{errors.slug}</span>
        )}
      </div>
      <div className="adm-field">
        <label htmlFor="cat-desc">Description</label>
        <textarea
          id="cat-desc"
          className="adm-textarea"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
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
          {editing ? "Update Category" : "Add Category"}
        </button>
        {editing && (
          <button
            type="button"
            className="adm-btn adm-btn-ghost"
            onClick={() => onDone?.()}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
