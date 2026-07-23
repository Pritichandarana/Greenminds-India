"use server";

import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import {
  createSession,
  destroySession,
  getCurrentAdmin,
  pruneExpiredSessions,
} from "@/lib/auth";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/passwords";
import { isRateLimited } from "@/lib/rate-limit";
import { loginSchema, zodFieldErrors, type ActionResult } from "@/lib/validation";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

export async function loginAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: zodFieldErrors(parsed.error) };
  }
  const { email, password } = parsed.data;
  const genericError: ActionResult = {
    ok: false,
    message: "Invalid email or password.",
  };

  if (isRateLimited(`login:${email}`, 10, 15 * 60 * 1000)) {
    return {
      ok: false,
      message: "Too many login attempts. Please wait a few minutes and try again.",
    };
  }

  const user = await db.adminUser.findUnique({ where: { email } });
  if (!user) {
    // Constant-ish time: still run a hash comparison so missing users
    // are not distinguishable by response time.
    await verifyPassword(password, "$2a$12$C6UzMDM.H6dfI/f/IKcEeO7ZBpDLheGnPmEDCS8SLC1P0oCRSUieG");
    return genericError;
  }

  if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
    return {
      ok: false,
      message: "Too many failed attempts. This account is temporarily locked — try again later.",
    };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    const failedAttempts = user.failedAttempts + 1;
    const lock = failedAttempts >= MAX_FAILED_ATTEMPTS;
    await db.adminUser.update({
      where: { id: user.id },
      data: {
        failedAttempts: lock ? 0 : failedAttempts,
        lockedUntil: lock ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000) : null,
      },
    });
    if (lock) {
      await audit({
        actorId: user.id,
        actorName: user.name,
        action: "LOGIN_LOCKED",
        entity: "AdminUser",
        entityId: user.id,
        detail: `Account locked for ${LOCK_MINUTES} minutes after repeated failures`,
      });
    }
    return genericError;
  }

  await db.adminUser.update({
    where: { id: user.id },
    data: { failedAttempts: 0, lockedUntil: null },
  });
  await pruneExpiredSessions();
  await createSession(user.id);
  await audit({
    actorId: user.id,
    actorName: user.name,
    action: "LOGIN",
    entity: "AdminUser",
    entityId: user.id,
  });
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  const admin = await getCurrentAdmin();
  await destroySession();
  if (admin) {
    await audit({
      actorId: admin.id,
      actorName: admin.name,
      action: "LOGOUT",
      entity: "AdminUser",
      entityId: admin.id,
    });
  }
  redirect("/admin/login");
}
