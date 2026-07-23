"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, Trash2 } from "lucide-react";
import {
  deleteEnquiryAction,
  saveEnquiryNotesAction,
  setEnquiryStatusAction,
} from "@/lib/actions/enquiries";
import RowActionForm from "@/components/admin/RowActionForm";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/validation";
import { useToast } from "@/components/admin/toast";

export default function EnquiryDetail({
  id,
  status,
  notes,
}: {
  id: string;
  status: string;
  notes: string;
}) {
  const router = useRouter();
  const { showToast } = useToast();
  const [pending, startTransition] = useTransition();
  const [noteText, setNoteText] = useState(notes);

  const changeStatus = (next: EnquiryStatus) => {
    startTransition(async () => {
      const result = await setEnquiryStatusAction(id, next);
      if (result.ok) {
        showToast("success", result.message ?? "Status updated.");
        router.refresh();
      } else {
        showToast("error", result.message ?? "Could not update the status.");
      }
    });
  };

  const saveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.set("notes", noteText);
    startTransition(async () => {
      const result = await saveEnquiryNotesAction(id, formData);
      if (result.ok) {
        showToast("success", result.message ?? "Notes saved.");
        router.refresh();
      } else {
        showToast("error", result.message ?? "Could not save the notes.");
      }
    });
  };

  return (
    <div className="adm-form">
      <div className="adm-field">
        <label htmlFor="enquiry-status">Status</label>
        <select
          id="enquiry-status"
          className="adm-select"
          value={status}
          disabled={pending}
          onChange={(e) => changeStatus(e.target.value as EnquiryStatus)}
        >
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>{s.replace("_", " ")}</option>
          ))}
        </select>
      </div>

      <form onSubmit={saveNotes} className="adm-form">
        <div className="adm-field">
          <label htmlFor="enquiry-notes">Internal notes</label>
          <textarea
            id="enquiry-notes"
            className="adm-textarea"
            rows={5}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Never shown publicly. Track follow-ups, call summaries, proposal status..."
          />
        </div>
        <button type="submit" className="adm-btn adm-btn-secondary" disabled={pending}>
          {pending ? <Loader2 size={15} className="adm-spin" /> : <Save size={15} />}
          Save Notes
        </button>
      </form>

      <hr className="adm-divider" />
      <RowActionForm
        action={deleteEnquiryAction.bind(null, id)}
        label="Delete Enquiry"
        icon={<Trash2 size={14} />}
        variant="danger"
        confirm={{
          title: "Delete this enquiry?",
          body: "The enquiry and its internal notes will be permanently deleted.",
          confirmLabel: "Delete enquiry",
        }}
      />
    </div>
  );
}
