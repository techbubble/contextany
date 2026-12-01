"use client";

import { useActionState, useState } from "react";
import ContextDoc from "./ContextDoc";
import { formatChars } from "@/lib/text";

// Editor for any layer (global, persona or named): optional name and
// description fields, a markdown body with preview, and a size meter.
export default function LayerEditor({
  action,
  hidden = {},
  nameField,
  descriptionField,
  extraFields,
  body: initialBody,
  maxChars,
  placeholder,
  submitLabel = "Save",
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const [body, setBody] = useState(initialBody || "");
  const [tab, setTab] = useState("write");
  const pct = Math.min(100, Math.round((body.length / maxChars) * 100));
  const meter = pct >= 100 ? "bg-danger" : pct >= 80 ? "bg-warning" : "bg-primary";

  return (
    <form action={formAction}>
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {state.error && <div className="alert alert-danger py-2">{state.error}</div>}
      {state.warning && <div className="alert alert-warning py-2">{state.warning}</div>}
      {state.ok && !state.error && !state.warning && (
        <div key={state.at} className="alert alert-success py-2">{state.ok}</div>
      )}
      {nameField && (
        <div className="mb-3">
          <label className="form-label" htmlFor="name">{nameField.label}</label>
          <input className="form-control" id="name" name="name" defaultValue={nameField.value} maxLength={80} required />
        </div>
      )}
      {descriptionField && (
        <div className="mb-3">
          <label className="form-label" htmlFor="description">{descriptionField.label}</label>
          <input
            className="form-control"
            id="description"
            name="description"
            defaultValue={descriptionField.value}
            maxLength={160}
            placeholder={descriptionField.placeholder}
          />
        </div>
      )}
      {extraFields}
      <div className="d-flex justify-content-between align-items-end mb-2">
        <ul className="nav nav-tabs border-0">
          {["write", "preview"].map((t) => (
            <li key={t} className="nav-item">
              <button
                type="button"
                className={`nav-link py-1 ${tab === t ? "active" : ""}`}
                onClick={() => setTab(t)}
              >
                {t === "write" ? "Write" : "Preview"}
              </button>
            </li>
          ))}
        </ul>
        <span className="small text-secondary">
          {formatChars(body.length)} of {formatChars(maxChars)} characters
        </span>
      </div>
      <div className="progress mb-2" style={{ height: 4 }} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={`progress-bar ${meter}`} style={{ width: `${pct}%` }} />
      </div>
      <textarea
        className={`form-control ca-editor ${tab === "write" ? "" : "d-none"}`}
        name="body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder={placeholder}
        rows={16}
      />
      {tab === "preview" && (
        body.trim() ? (
          <ContextDoc label="Preview" scroll>{body}</ContextDoc>
        ) : (
          <p className="text-secondary border rounded p-3 mb-0">Nothing to preview.</p>
        )
      )}
      <div className="mt-3">
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
