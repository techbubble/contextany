"use client";

import { useCallback, useState } from "react";
import CommentForm from "./CommentForm";

export default function ReplyToggle({ itemKey, parentId }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return open ? (
    <CommentForm itemKey={itemKey} parentId={parentId} compact onDone={close} />
  ) : (
    <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={() => setOpen(true)}>
      Reply
    </button>
  );
}
