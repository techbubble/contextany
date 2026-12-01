"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { addCommentAction } from "@/app/library-actions";

export default function CommentForm({ itemKey, parentId, compact = false, onDone }) {
  const [state, formAction, pending] = useActionState(addCommentAction, {});
  const [body, setBody] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    if (state.ok) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clear after a successful post
      setBody("");
      onDone?.();
    }
  }, [state, onDone]);

  useEffect(() => {
    if (compact) ref.current?.focus();
  }, [compact]);

  return (
    <form action={formAction} className={compact ? "mt-2" : "mb-4"}>
      <input type="hidden" name="item_key" value={itemKey} />
      {parentId && <input type="hidden" name="parent_id" value={parentId} />}
      {state.error && <div className="alert alert-danger py-1 small mb-2">{state.error}</div>}
      <textarea
        ref={ref}
        name="body"
        className="form-control mb-2"
        rows={compact ? 2 : 3}
        maxLength={2000}
        placeholder={parentId ? "Write a reply..." : "Share how you used it, or suggest an improvement..."}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary btn-sm" disabled={pending || !body.trim()}>
        {pending ? "Posting..." : parentId ? "Reply" : "Comment"}
      </button>
      {compact && (
        <button type="button" className="btn btn-link btn-sm" onClick={() => onDone?.()}>Cancel</button>
      )}
    </form>
  );
}
