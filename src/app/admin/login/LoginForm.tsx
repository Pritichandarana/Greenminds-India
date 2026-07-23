"use client";

import { useActionState } from "react";
import { Leaf, Loader2, LogIn } from "lucide-react";
import { loginAction } from "@/lib/actions/auth";
import type { ActionResult } from "@/lib/validation";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    loginAction,
    null
  );

  return (
    <div className="adm-login-wrap">
      <div className="adm-login-card">
        <div className="login-brand">
          <span className="brand-badge" aria-hidden>
            <Leaf size={22} />
          </span>
          <h1>Green Minds Admin</h1>
          <p className="login-sub">Sign in to manage website content</p>
        </div>

        <form action={formAction} className="adm-form" noValidate>
          {state && !state.ok && state.message && (
            <div className="adm-form-error" role="alert">
              {state.message}
            </div>
          )}

          <div className="adm-field">
            <label htmlFor="login-email">
              Email <span className="req" aria-hidden>*</span>
            </label>
            <input
              id="login-email"
              className="adm-input"
              type="email"
              name="email"
              autoComplete="username"
              required
              aria-invalid={Boolean(state?.fieldErrors?.email)}
              aria-describedby={state?.fieldErrors?.email ? "login-email-error" : undefined}
            />
            {state?.fieldErrors?.email && (
              <span className="adm-field-error" id="login-email-error">
                {state.fieldErrors.email}
              </span>
            )}
          </div>

          <div className="adm-field">
            <label htmlFor="login-password">
              Password <span className="req" aria-hidden>*</span>
            </label>
            <input
              id="login-password"
              className="adm-input"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              aria-invalid={Boolean(state?.fieldErrors?.password)}
              aria-describedby={
                state?.fieldErrors?.password ? "login-password-error" : undefined
              }
            />
            {state?.fieldErrors?.password && (
              <span className="adm-field-error" id="login-password-error">
                {state.fieldErrors.password}
              </span>
            )}
          </div>

          <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
            {pending ? (
              <Loader2 size={16} className="adm-spin" aria-hidden />
            ) : (
              <LogIn size={16} aria-hidden />
            )}
            {pending ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
