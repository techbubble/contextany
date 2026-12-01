"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({ children, pendingText = "Saving...", className = "btn btn-primary", confirm, ...rest }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={className}
      disabled={pending}
      onClick={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
      {...rest}
    >
      {pending ? pendingText : children}
    </button>
  );
}
