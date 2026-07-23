"use server";

import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/passwords";
import {
  passwordChangeSchema,
  profileSchema,
  zodFieldErrors,
  type ActionResult,
} from "@/lib/validation";

export async function updateProfileAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodFieldErrors(parsed.error) };
  }
  const { name, email } = parsed.data;

  const emailTaken = await db.adminUser.findFirst({
    where: { email, NOT: { id: admin.id } },
    select: { id: true },
  });
  if (emailTaken) {
    return { ok: false, fieldErrors: { email: "This email is already in use." } };
  }

  await db.adminUser.update({ where: { id: admin.id }, data: { name, email } });
  await audit({
    actorId: admin.id,
    actorName: name,
    action: "PROFILE_UPDATE",
    entity: "AdminUser",
    entityId: admin.id,
  });
  return { ok: true, message: "Profile updated." };
}

export async function changePasswordAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const admin = await requireAdmin();
  const parsed = passwordChangeSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodFieldErrors(parsed.error) };
  }
  const { currentPassword, newPassword } = parsed.data;

  const user = await db.adminUser.findUnique({ where: { id: admin.id } });
  if (!user) return { ok: false, message: "Account not found." };

  const valid = await verifyPassword(currentPassword, user.passwordHash);
  if (!valid) {
    return { ok: false, fieldErrors: { currentPassword: "Current password is incorrect." } };
  }

  const passwordHash = await hashPassword(newPassword);
  await db.$transaction([
    db.adminUser.update({ where: { id: admin.id }, data: { passwordHash } }),
    // Invalidate every other session for this account.
    db.session.deleteMany({ where: { userId: admin.id } }),
  ]);

  await audit({
    actorId: admin.id,
    actorName: admin.name,
    action: "PASSWORD_CHANGE",
    entity: "AdminUser",
    entityId: admin.id,
  });
  return {
    ok: true,
    message: "Password changed. You will need to sign in again.",
    redirectTo: "/admin/login",
  };
}
