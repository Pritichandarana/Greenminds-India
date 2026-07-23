"use client";

import React, { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { ActionResult } from "@/lib/validation";
import { useToast } from "@/components/admin/toast";

interface RowActionFormProps {
  /** Server action already bound to the target entity id. */
  action: () => Promise<ActionResult>;
  label: string;
  icon?: React.ReactNode;
  variant?: "outline" | "danger" | "secondary" | "ghost" | "primary";
  /** When set, an accessible confirmation dialog is shown before running. */
  confirm?: { title: string; body: string; confirmLabel?: string };
  title?: string;
}

/**
 * Small client form for table row actions (publish, archive, delete, ...).
 * Handles confirmation dialogs, pending state, toasts and route refresh.
 */
export default function RowActionForm({
  action,
  label,
  icon,
  variant = "outline",
  confirm,
  title,
}: RowActionFormProps) {
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const { showToast } = useToast();

  const run = () => {
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) {
          showToast("success", result.message ?? "Done.");
          router.refresh();
        } else {
          showToast("error", result.message ?? "Something went wrong.");
        }
      } catch {
        showToast("error", "Something went wrong. Please try again.");
      }
    });
  };

  const handleClick = () => {
    if (confirm) {
      setOpen(true);
      requestAnimationFrame(() => dialogRef.current?.showModal());
    } else {
      run();
    }
  };

  const closeDialog = () => {
    dialogRef.current?.close();
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={`adm-btn adm-btn-${variant} adm-btn-sm`}
        onClick={handleClick}
        disabled={pending}
        title={title ?? label}
      >
        {pending ? <Loader2 size={14} className="adm-spin" aria-hidden /> : icon}
        {label}
      </button>
      {open && confirm && (
        <dialog
          ref={dialogRef}
          className="adm-dialog"
          onClose={() => setOpen(false)}
          aria-labelledby={undefined}
        >
          <div className="adm-dialog-body">
            <h3>{confirm.title}</h3>
            <p>{confirm.body}</p>
            <div className="adm-dialog-actions">
              <button type="button" className="adm-btn adm-btn-outline" onClick={closeDialog}>
                Cancel
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-danger"
                onClick={() => {
                  closeDialog();
                  run();
                }}
              >
                {confirm.confirmLabel ?? "Confirm"}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
