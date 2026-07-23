"use client";

import React, { useState } from "react";
import { FolderTree, Pencil, Tag, Trash2 } from "lucide-react";
import { deleteCategoryAction, deleteTagAction } from "@/lib/actions/categories";
import CategoryForm, { type CategoryFormValue } from "@/components/admin/CategoryForm";
import RowActionForm from "@/components/admin/RowActionForm";

export interface CategoryRow extends CategoryFormValue {
  postCount: number;
}

export interface TagRow {
  id: string;
  name: string;
  postCount: number;
}

export default function CategoriesManager({
  categories,
  tags,
}: {
  categories: CategoryRow[];
  tags: TagRow[];
}) {
  const [editing, setEditing] = useState<CategoryFormValue | null>(null);

  return (
    <div className="adm-two-col">
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="adm-card">
          {categories.length === 0 ? (
            <div className="adm-empty">
              <FolderTree size={34} />
              <p className="empty-title">No categories yet</p>
              <p className="empty-sub">Add a category using the form on this page.</p>
            </div>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Slug</th>
                    <th scope="col">Posts</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id}>
                      <td className="cell-title">{category.name}</td>
                      <td className="cell-muted">/{category.slug}</td>
                      <td className="cell-muted">{category.postCount}</td>
                      <td>
                        <div className="adm-row-actions">
                          <button
                            type="button"
                            className="adm-btn adm-btn-outline adm-btn-sm"
                            onClick={() => setEditing(category)}
                          >
                            <Pencil size={13} /> Edit
                          </button>
                          <RowActionForm
                            action={deleteCategoryAction.bind(null, category.id)}
                            label="Delete"
                            icon={<Trash2 size={13} />}
                            variant="danger"
                            confirm={{
                              title: "Delete this category?",
                              body:
                                category.postCount > 0
                                  ? `${category.postCount} post(s) still use "${category.name}" — deletion will be blocked until they are reassigned.`
                                  : `"${category.name}" will be permanently deleted.`,
                              confirmLabel: "Delete category",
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

        <div className="adm-card adm-card-pad">
          <h2 className="adm-card-title">
            <Tag size={16} /> Tags
          </h2>
          {tags.length === 0 ? (
            <p className="adm-inline-note">
              No tags yet. Tags are created from the blog editor.
            </p>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="adm-badge adm-badge-gray"
                  style={{ gap: 7, paddingRight: 6 }}
                >
                  {tag.name} · {tag.postCount}
                  <RowActionForm
                    action={deleteTagAction.bind(null, tag.id)}
                    label=""
                    title={`Delete tag ${tag.name}`}
                    icon={<Trash2 size={11} />}
                    variant="ghost"
                    confirm={{
                      title: `Delete tag "${tag.name}"?`,
                      body: `The tag will be removed from ${tag.postCount} post(s). This cannot be undone.`,
                      confirmLabel: "Delete tag",
                    }}
                  />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="adm-card adm-card-pad">
        <h2 className="adm-card-title">
          {editing ? `Edit: ${editing.name}` : "Add Category"}
        </h2>
        <CategoryForm editing={editing} onDone={() => setEditing(null)} />
      </div>
    </div>
  );
}
