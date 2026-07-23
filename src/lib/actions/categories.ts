"use server";

import { revalidatePath } from "next/cache";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  categorySchema,
  zodFieldErrors,
  type ActionResult,
} from "@/lib/validation";

export async function saveCategoryAction(
  id: string | null,
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") ?? undefined,
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodFieldErrors(parsed.error) };
  }
  const data = parsed.data;

  const clash = await db.blogCategory.findFirst({
    where: {
      OR: [{ name: data.name }, { slug: data.slug }],
      ...(id ? { NOT: { id } } : {}),
    },
  });
  if (clash) {
    return {
      ok: false,
      fieldErrors: {
        [clash.name === data.name ? "name" : "slug"]:
          "A category with this value already exists.",
      },
    };
  }

  if (id) {
    const existing = await db.blogCategory.findUnique({ where: { id } });
    if (!existing) return { ok: false, message: "Category not found." };
    await db.blogCategory.update({
      where: { id },
      data: { name: data.name, slug: data.slug, description: data.description ?? null },
    });
  } else {
    await db.blogCategory.create({
      data: { name: data.name, slug: data.slug, description: data.description ?? null },
    });
  }

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: id ? "CATEGORY_UPDATE" : "CATEGORY_CREATE",
    entity: "BlogCategory",
    entityId: id,
    detail: data.name,
  });
  revalidatePath("/blog");
  return { ok: true, message: id ? "Category updated." : "Category created." };
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const category = await db.blogCategory.findUnique({
    where: { id },
    include: { _count: { select: { posts: true } } },
  });
  if (!category) return { ok: false, message: "Category not found." };
  if (category._count.posts > 0) {
    return {
      ok: false,
      message: `Cannot delete: ${category._count.posts} post(s) use this category. Reassign them first.`,
    };
  }
  await db.blogCategory.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "CATEGORY_DELETE",
    entity: "BlogCategory",
    entityId: id,
    detail: category.name,
  });
  revalidatePath("/blog");
  return { ok: true, message: "Category deleted." };
}

export async function deleteTagAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const tag = await db.blogTag.findUnique({ where: { id } });
  if (!tag) return { ok: false, message: "Tag not found." };
  await db.blogTag.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "TAG_DELETE",
    entity: "BlogTag",
    entityId: id,
    detail: tag.name,
  });
  return { ok: true, message: "Tag deleted." };
}
