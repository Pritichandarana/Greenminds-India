"use client";

import React, { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Loader2, Save } from "lucide-react";
import { changePasswordAction, updateProfileAction } from "@/lib/actions/profile";
import { useToast } from "@/components/admin/toast";
import type { ActionResult } from "@/lib/validation";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span className="adm-field-error" id={id}>
      {message}
    </span>
  );
}

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    updateProfileAction,
    null
  );

  useEffect(() => {
    if (state?.ok) {
      showToast("success", state.message ?? "Profile updated.");
      router.refresh();
    } else if (state && !state.ok && state.message) {
      showToast("error", state.message);
    }
  }, [state, router, showToast]);

  return (
    <form action={formAction} className="adm-form" noValidate>
      <div className="adm-field">
        <label htmlFor="profile-name">
          Name <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="profile-name"
          className="adm-input"
          name="name"
          defaultValue={name}
          required
          aria-invalid={Boolean(state?.fieldErrors?.name)}
          aria-describedby={state?.fieldErrors?.name ? "profile-name-error" : undefined}
        />
        <FieldError id="profile-name-error" message={state?.fieldErrors?.name} />
      </div>
      <div className="adm-field">
        <label htmlFor="profile-email">
          Email <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="profile-email"
          className="adm-input"
          type="email"
          name="email"
          defaultValue={email}
          required
          aria-invalid={Boolean(state?.fieldErrors?.email)}
          aria-describedby={state?.fieldErrors?.email ? "profile-email-error" : undefined}
        />
        <FieldError id="profile-email-error" message={state?.fieldErrors?.email} />
      </div>
      <div>
        <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <Save size={15} />}
          Save Profile
        </button>
      </div>
    </form>
  );
}

export function PasswordForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    changePasswordAction,
    null
  );

  useEffect(() => {
    if (state?.ok) {
      showToast("success", state.message ?? "Password changed.");
      if (state.redirectTo) router.push(state.redirectTo);
    } else if (state && !state.ok && state.message) {
      showToast("error", state.message);
    }
  }, [state, router, showToast]);

  return (
    <form action={formAction} className="adm-form" noValidate>
      <div className="adm-field">
        <label htmlFor="pw-current">
          Current password <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="pw-current"
          className="adm-input"
          type="password"
          name="currentPassword"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(state?.fieldErrors?.currentPassword)}
          aria-describedby={state?.fieldErrors?.currentPassword ? "pw-current-error" : undefined}
        />
        <FieldError id="pw-current-error" message={state?.fieldErrors?.currentPassword} />
      </div>
      <div className="adm-field">
        <label htmlFor="pw-new">
          New password <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="pw-new"
          className="adm-input"
          type="password"
          name="newPassword"
          autoComplete="new-password"
          required
          aria-invalid={Boolean(state?.fieldErrors?.newPassword)}
          aria-describedby="pw-new-hint pw-new-error"
        />
        <span className="field-hint" id="pw-new-hint">At least 10 characters.</span>
        <FieldError id="pw-new-error" message={state?.fieldErrors?.newPassword} />
      </div>
      <div className="adm-field">
        <label htmlFor="pw-confirm">
          Confirm new password <span className="req" aria-hidden>*</span>
        </label>
        <input
          id="pw-confirm"
          className="adm-input"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          required
          aria-invalid={Boolean(state?.fieldErrors?.confirmPassword)}
          aria-describedby={state?.fieldErrors?.confirmPassword ? "pw-confirm-error" : undefined}
        />
        <FieldError id="pw-confirm-error" message={state?.fieldErrors?.confirmPassword} />
      </div>
      <div>
        <button type="submit" className="adm-btn adm-btn-secondary" disabled={pending}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <KeyRound size={15} />}
          Change Password
        </button>
      </div>
    </form>
  );
}
