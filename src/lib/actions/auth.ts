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
  try {
    console.log("[AUTH_DIAGNOSTIC] loginAction initiated.");
    console.log("[AUTH_DIAGNOSTIC] DATABASE_URL exists:", Boolean(process.env.DATABASE_URL));
    console.log("[AUTH_DIAGNOSTIC] AUTH_SECRET exists:", Boolean(process.env.AUTH_SECRET));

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

    let user;
    try {
      user = await db.adminUser.findUnique({ where: { email } });
      console.log("[AUTH_DIAGNOSTIC] Prisma AdminUser query executed. Admin user found:", Boolean(user));
    } catch (dbErr: unknown) {
      const err = dbErr as Error;
      console.error("[AUTH_DIAGNOSTIC] Database connection / query error during AdminUser lookup:", err.message);
      return {
        ok: false,
        message: "Unable to sign in right now. Please try again.",
      };
    }

    if (!user) {
      await verifyPassword(password, "$2a$12$C6UzMDM.H6dfI/f/IKcEeO7ZBpDLheGnPmEDCS8SLC1P0oCRSUieG").catch(() => undefined);
      return genericError;
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      return {
        ok: false,
        message: "Too many failed attempts. This account is temporarily locked — try again later.",
      };
    }

    const valid = await verifyPassword(password, user.passwordHash);
    console.log("[AUTH_DIAGNOSTIC] Password verification executed. Result:", valid);
    if (!valid) {
      const failedAttempts = user.failedAttempts + 1;
      const lock = failedAttempts >= MAX_FAILED_ATTEMPTS;
      await db.adminUser
        .update({
          where: { id: user.id },
          data: {
            failedAttempts: lock ? 0 : failedAttempts,
            lockedUntil: lock ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000) : null,
          },
        })
        .catch((err: Error) => console.error("[AUTH_DIAGNOSTIC] Failed to update failedAttempts:", err.message));

      if (lock) {
        await audit({
          actorId: user.id,
          actorName: user.name,
          action: "LOGIN_LOCKED",
          entity: "AdminUser",
          entityId: user.id,
          detail: `Account locked for ${LOCK_MINUTES} minutes after repeated failures`,
        }).catch((err: Error) => console.error("[AUTH_DIAGNOSTIC] Failed to audit lock:", err.message));
      }
      return genericError;
    }

    await db.adminUser
      .update({
        where: { id: user.id },
        data: { failedAttempts: 0, lockedUntil: null },
      })
      .catch((err: Error) => console.error("[AUTH_DIAGNOSTIC] Failed to reset failedAttempts:", err.message));

    await pruneExpiredSessions().catch(() => undefined);

    try {
      await createSession(user.id);
      console.log("[AUTH_DIAGNOSTIC] Session creation succeeded.");
    } catch (sessionErr: unknown) {
      const err = sessionErr as Error;
      console.error("[AUTH_DIAGNOSTIC] Session creation failed:", err.message);
      return {
        ok: false,
        message: "Unable to sign in right now. Please try again.",
      };
    }

    await audit({
      actorId: user.id,
      actorName: user.name,
      action: "LOGIN",
      entity: "AdminUser",
      entityId: user.id,
    }).catch((err: Error) => console.error("[AUTH_DIAGNOSTIC] Audit log failed:", err.message));

    redirect("/admin");
  } catch (error: unknown) {
    const err = error as { message?: string; digest?: string };
    if (err?.message === "NEXT_REDIRECT" || err?.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("[AUTH_ERROR] Unhandled exception in loginAction:", error);
    return {
      ok: false,
      message: "Unable to sign in right now. Please try again.",
    };
  }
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
