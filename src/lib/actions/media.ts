"use server";

import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ActionResult } from "@/lib/validation";
import { z } from "zod";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

function matchesMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  switch (mimeType) {
    case "image/jpeg":
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case "image/png":
      return (
        buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47
      );
    case "image/gif":
      return buffer.subarray(0, 3).toString("ascii") === "GIF";
    case "image/webp":
      return (
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      );
    default:
      return false;
  }
}

function readImageDimensions(
  buffer: Buffer,
  mimeType: string
): { width: number | null; height: number | null } {
  try {
    if (mimeType === "image/png" && buffer.length >= 24) {
      return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
    }
    if (mimeType === "image/gif" && buffer.length >= 10) {
      return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
    }
    if (mimeType === "image/jpeg") {
      let offset = 2;
      while (offset + 9 < buffer.length) {
        if (buffer[offset] !== 0xff) break;
        const marker = buffer[offset + 1];
        const size = buffer.readUInt16BE(offset + 2);
        // SOF0-SOF15 markers (excluding DHT/DAC/restart) carry dimensions.
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return {
            height: buffer.readUInt16BE(offset + 5),
            width: buffer.readUInt16BE(offset + 7),
          };
        }
        offset += 2 + size;
      }
    }
    if (mimeType === "image/webp" && buffer.length >= 30) {
      const format = buffer.subarray(12, 16).toString("ascii");
      if (format === "VP8X") {
        return {
          width: 1 + buffer.readUIntLE(24, 3),
          height: 1 + buffer.readUIntLE(27, 3),
        };
      }
      if (format === "VP8 ") {
        return {
          width: buffer.readUInt16LE(26) & 0x3fff,
          height: buffer.readUInt16LE(28) & 0x3fff,
        };
      }
    }
  } catch {
    // Fall through to unknown dimensions.
  }
  return { width: null, height: null };
}

function sanitizeFileName(name: string): string {
  const base = path.basename(name, path.extname(name));
  const clean = base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
  return clean || "image";
}

export interface UploadResult extends ActionResult {
  url?: string;
  id?: string;
}

export async function uploadMediaAction(formData: FormData): Promise<UploadResult> {
  const admin = await requireAdmin();

  const file = formData.get("file");
  const altText = String(formData.get("altText") ?? "").trim().slice(0, 300);
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Choose an image file to upload." };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, message: "File is too large. Maximum size is 5 MB." };
  }
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return { ok: false, message: "Only JPEG, PNG, WebP and GIF images are allowed." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesMagicBytes(buffer, file.type)) {
    return { ok: false, message: "File content does not match its image type." };
  }

  const safeBase = sanitizeFileName(file.name);
  const fileName = `${safeBase}-${randomBytes(6).toString("hex")}${ext}`;
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, fileName), buffer);

  const { width, height } = readImageDimensions(buffer, file.type);
  const url = `/uploads/${fileName}`;
  const asset = await db.mediaAsset.create({
    data: {
      fileName,
      url,
      altText: altText || null,
      mimeType: file.type,
      sizeBytes: file.size,
      width,
      height,
    },
  });

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "MEDIA_UPLOAD",
    entity: "MediaAsset",
    entityId: asset.id,
    detail: fileName,
  });

  return { ok: true, message: "Image uploaded.", url, id: asset.id };
}

export async function updateMediaAltAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = z.string().trim().max(300).safeParse(formData.get("altText"));
  if (!parsed.success) {
    return { ok: false, message: "Alt text is too long." };
  }
  const asset = await db.mediaAsset.findUnique({ where: { id } });
  if (!asset) return { ok: false, message: "Media asset not found." };
  await db.mediaAsset.update({
    where: { id },
    data: { altText: parsed.data || null },
  });
  return { ok: true, message: "Alt text updated." };
}

export async function deleteMediaAction(id: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const asset = await db.mediaAsset.findUnique({ where: { id } });
  if (!asset) return { ok: false, message: "Media asset not found." };

  // Protect files referenced by published content.
  const usage = await db.blogPost.count({
    where: {
      status: { in: ["PUBLISHED", "SCHEDULED"] },
      OR: [
        { featuredImage: asset.url },
        { ogImage: asset.url },
        { content: { contains: asset.url } },
      ],
    },
  });
  const certUsage = await db.certificate.count({
    where: { isActive: true, image: asset.url },
  });
  if (usage > 0 || certUsage > 0) {
    return {
      ok: false,
      message: "This file is used by published content and cannot be deleted.",
    };
  }

  await db.mediaAsset.delete({ where: { id } });
  if (asset.url.startsWith("/uploads/")) {
    const filePath = path.join(process.cwd(), "public", "uploads", path.basename(asset.url));
    await fs.unlink(filePath).catch(() => undefined);
  }

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "MEDIA_DELETE",
    entity: "MediaAsset",
    entityId: id,
    detail: asset.fileName,
  });

  return { ok: true, message: "Media deleted." };
}
