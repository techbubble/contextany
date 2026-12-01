"use client";

import { useActionState, useState } from "react";
import { submitToLibraryAction } from "@/app/app/actions";

export default function SubmitToLibrary({ contextId, name, description, categories, pending: alreadyPending }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(submitToLibraryAction, {});

  if (state.ok) return <div className="alert alert-success py-2 small">{state.ok}</div>;
  if (!open) {
    return (
      <div>
        <button type="button" className="btn btn-outline-warning text-dark btn-sm" onClick={() => setOpen(true)}>
          {alreadyPending ? "Resubmit to library" : "Submit to library"}
        </button>
        {alreadyPending && <span className="small text-secondary ms-2">A submission is in review.</span>}
      </div>
    );
  }
  return (
    <form action={formAction} className="border rounded p-3 bg-light">
      <input type="hidden" name="context_id" value={contextId} />
      <p className="small mb-2">
        Sends a snapshot of the saved text of this named context for review. About me and persona text are never included.
        Once approved it is published in the User gallery, credited to you. Later edits here do not change it.
      </p>
      {state.error && <div className="alert alert-danger py-2 small">{state.error}</div>}
      <div className="mb-2">
        <label className="form-label small mb-1" htmlFor="lib-title">Title</label>
        <input className="form-control form-control-sm" id="lib-title" name="title" defaultValue={name} maxLength={80} required />
      </div>
      <div className="mb-2">
        <label className="form-label small mb-1" htmlFor="lib-desc">One-line description</label>
        <input className="form-control form-control-sm" id="lib-desc" name="description" defaultValue={description} maxLength={160} required />
      </div>
      <div className="mb-3">
        <label className="form-label small mb-1" htmlFor="lib-cat">Category</label>
        <select className="form-select form-select-sm" id="lib-cat" name="category" required defaultValue="">
          <option value="" disabled>Choose...</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <button type="submit" className="btn btn-warning btn-sm" disabled={pending}>{pending ? "Submitting..." : "Submit for review"}</button>
      <button type="button" className="btn btn-link btn-sm" onClick={() => setOpen(false)}>Cancel</button>
    </form>
  );
}
