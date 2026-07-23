"use server";

import { revalidatePath } from "next/cache";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { sanitizeRichText } from "@/lib/sanitize";
import { slugify } from "@/lib/slug";
import {
  blogPostSchema,
  zodFieldErrors,
  type ActionResult,
  type BlogStatus,
} from "@/lib/validation";

function revalidateBlog(slug?: string): void {
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
}

async function syncTags(postId: string, tagNames: string[]): Promise<void> {
  const unique = Array.from(
    new Map(tagNames.map((t) => [t.toLowerCase(), t.trim()])).values()
  ).filter(Boolean);

  await db.$transaction(async (tx) => {
    const tagIds: string[] = [];
    for (const name of unique) {
      const slug = slugify(name);
      if (!slug) continue;
      const tag = await tx.blogTag.upsert({
        where: { slug },
        update: {},
        create: { name, slug },
      });
      tagIds.push(tag.id);
    }
    await tx.blogPostTag.deleteMany({ where: { postId } });
    if (tagIds.length > 0) {
      await tx.blogPostTag.createMany({
        data: tagIds.map((tagId) => ({ postId, tagId })),
      });
    }
  });
}

function resolveDates(
  status: BlogStatus,
  scheduledAtRaw: string | undefined,
  existingPublishedAt: Date | null
): { publishedAt: Date | null; scheduledAt: Date | null; error?: string } {
  if (status === "SCHEDULED") {
    if (!scheduledAtRaw) {
      return {
        publishedAt: existingPublishedAt,
        scheduledAt: null,
        error: "Choose a schedule date and time.",
      };
    }
    const scheduledAt = new Date(scheduledAtRaw);
    if (Number.isNaN(scheduledAt.getTime())) {
      return {
        publishedAt: existingPublishedAt,
        scheduledAt: null,
        error: "The schedule date is not valid.",
      };
    }
    if (scheduledAt.getTime() <= Date.now()) {
      return {
        publishedAt: existingPublishedAt,
        scheduledAt: null,
        error: "The schedule date must be in the future.",
      };
    }
    return { publishedAt: scheduledAt, scheduledAt };
  }
  if (status === "PUBLISHED") {
    return { publishedAt: existingPublishedAt ?? new Date(), scheduledAt: null };
  }
  return { publishedAt: existingPublishedAt, scheduledAt: null };
}

export async function saveBlogPostAction(
  id: string | null,
  input: unknown
): Promise<ActionResult> {
  const admin = await requireAdmin();

  const parsed = blogPostSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: zodFieldErrors(parsed.error),
    };
  }
  const data = parsed.data;

  const existing = id ? await db.blogPost.findUnique({ where: { id } }) : null;
  if (id && !existing) {
    return { ok: false, message: "Blog post not found." };
  }

  const slugTaken = await db.blogPost.findFirst({
    where: { slug: data.slug, ...(id ? { NOT: { id } } : {}) },
    select: { id: true },
  });
  if (slugTaken) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: { slug: "This slug is already used by another post." },
    };
  }

  if (data.categoryId) {
    const category = await db.blogCategory.findUnique({ where: { id: data.categoryId } });
    if (!category) {
      return {
        ok: false,
        message: "Please fix the highlighted fields.",
        fieldErrors: { categoryId: "Selected category no longer exists." },
      };
    }
  }

  const dates = resolveDates(data.status, data.scheduledAt, existing?.publishedAt ?? null);
  if (dates.error) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: { scheduledAt: dates.error },
    };
  }

  const content = sanitizeRichText(data.content);
  const record = {
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt,
    content,
    featuredImage: data.featuredImage ?? null,
    featuredImageAlt: data.featuredImageAlt ?? null,
    categoryId: data.categoryId ?? null,
    status: data.status,
    publishedAt: dates.publishedAt,
    scheduledAt: dates.scheduledAt,
    readTime: data.readTime ?? null,
    seoTitle: data.seoTitle ?? null,
    seoDescription: data.seoDescription ?? null,
    canonicalUrl: data.canonicalUrl ?? null,
    ogImage: data.ogImage ?? null,
    isFeatured: data.isFeatured,
    authorName: data.authorName ?? admin.name,
    authorRole: data.authorRole ?? null,
  };

  let postId: string;
  if (existing) {
    await db.blogPost.update({ where: { id: existing.id }, data: record });
    postId = existing.id;
  } else {
    const created = await db.blogPost.create({
      data: { ...record, authorId: admin.id },
    });
    postId = created.id;
  }
  await syncTags(postId, data.tags);

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: existing ? "BLOG_UPDATE" : "BLOG_CREATE",
    entity: "BlogPost",
    entityId: postId,
    detail: `${data.title} (${data.status})`,
  });

  revalidateBlog(data.slug);
  if (existing && existing.slug !== data.slug) revalidateBlog(existing.slug);

  return {
    ok: true,
    message: existing ? "Blog post updated." : "Blog post created.",
    redirectTo: `/admin/blogs/${postId}/edit`,
  };
}

export async function setBlogStatusAction(
  id: string,
  status: BlogStatus
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status)) {
    return { ok: false, message: "Unsupported status change." };
  }
  const post = await db.blogPost.findUnique({ where: { id } });
  if (!post) return { ok: false, message: "Blog post not found." };

  await db.blogPost.update({
    where: { id },
    data: {
      status,
      publishedAt:
        status === "PUBLISHED" ? post.publishedAt ?? new Date() : post.publishedAt,
      scheduledAt: status === "PUBLISHED" ? null : post.scheduledAt,
    },
  });

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: `BLOG_${status}`,
    entity: "BlogPost",
    entityId: id,
    detail: post.title,
  });
  revalidateBlog(post.slug);
  return { ok: true, message: `Post marked as ${status.toLowerCase()}.` };
}

export async function duplicateBlogPostAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const post = await db.blogPost.findUnique({ where: { id }, include: { tags: true } });
  if (!post) return { ok: false, message: "Blog post not found." };

  let slug = `${post.slug}-copy`;
  let attempt = 1;
  while (await db.blogPost.findUnique({ where: { slug }, select: { id: true } })) {
    attempt += 1;
    slug = `${post.slug}-copy-${attempt}`;
  }

  const copy = await db.blogPost.create({
    data: {
      title: `${post.title} (Copy)`,
      slug,
      excerpt: post.excerpt,
      content: post.content,
      featuredImage: post.featuredImage,
      featuredImageAlt: post.featuredImageAlt,
      authorId: admin.id,
      authorName: post.authorName,
      authorRole: post.authorRole,
      categoryId: post.categoryId,
      status: "DRAFT",
      readTime: post.readTime,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      canonicalUrl: null,
      ogImage: post.ogImage,
      isFeatured: false,
      tags: {
        create: post.tags.map((t) => ({ tagId: t.tagId })),
      },
    },
  });

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "BLOG_DUPLICATE",
    entity: "BlogPost",
    entityId: copy.id,
    detail: `Duplicated from ${post.title}`,
  });
  return { ok: true, message: "Post duplicated as a draft." };
}

export async function deleteBlogPostAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const post = await db.blogPost.findUnique({ where: { id } });
  if (!post) return { ok: false, message: "Blog post not found." };

  await db.blogPost.delete({ where: { id } });
  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "BLOG_DELETE",
    entity: "BlogPost",
    entityId: id,
    detail: post.title,
  });
  revalidateBlog(post.slug);
  return { ok: true, message: "Blog post deleted." };
}
