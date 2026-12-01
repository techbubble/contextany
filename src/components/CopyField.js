"use client";

import { useState } from "react";

export default function CopyField({ value, label = "Copy" }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="input-group">
      <input className="form-control font-monospace small" value={value} readOnly onFocus={(e) => e.target.select()} />
      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            // clipboard blocked; the field is still selectable
          }
        }}
      >
        {copied ? "Copied" : label}
      </button>
    </div>
  );
}
