import Link from "next/link";
import { sql } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import CommentForm from "./CommentForm";
import ReplyToggle from "./ReplyToggle";
import SubmitButton from "./SubmitButton";
import { deleteCommentAction } from "@/app/library-actions";

const MAX_INDENT = 4;

function timeAgo(d) {
  const s = Math.max(1, Math.round((Date.now() - new Date(d).getTime()) / 1000));
  const units = [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [u, secs] of units) {
    const v = Math.floor(s / secs);
    if (v >= 1) return `${v} ${u}${v === 1 ? "" : "s"} ago`;
  }
  return "just now";
}

function Thread({ node, depth, itemKey, user, loginHref }) {
  const c = node.comment;
  const canDelete = user && !c.deleted_at && (user.isAdmin || user.id === Number(c.user_id));
  return (
    <li className={depth > 0 ? "ca-thread-child" : "ca-thread-root"}>
      <div className="small mb-1">
        {c.handle ? <Link href={`/u/${c.handle}`} className="fw-semibold text-decoration-none">@{c.handle}</Link> : <span className="text-secondary">former member</span>}
        <span className="text-secondary ms-2">{timeAgo(c.created_at)}</span>
      </div>
      {c.deleted_at ? (
        <p className="text-secondary fst-italic small mb-1">Comment deleted.</p>
      ) : (
        <p className="mb-1" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{c.body}</p>
      )}
      <div className="d-flex gap-3 align-items-start small">
        {user?.handle ? (
          !c.deleted_at && <ReplyToggle itemKey={itemKey} parentId={Number(c.id)} />
        ) : (
          <Link href={loginHref} className="text-decoration-none">Reply</Link>
        )}
        {canDelete && (
          <form action={deleteCommentAction}>
            <input type="hidden" name="comment_id" value={c.id} />
            <SubmitButton className="btn btn-link btn-sm p-0 text-secondary text-decoration-none" pendingText="Deleting..." confirm="Delete this comment?">
              Delete
            </SubmitButton>
          </form>
        )}
      </div>
      {node.children.length > 0 && (
        <ul className={`list-unstyled mt-2 ${depth < MAX_INDENT ? "ca-thread-indent" : ""}`}>
          {node.children.map((ch) => (
            <Thread key={ch.comment.id} node={ch} depth={depth + 1} itemKey={itemKey} user={user} loginHref={loginHref} />
          ))}
        </ul>
      )}
    </li>
  );
}

// Threaded comments under a public library item.
export default async function Comments({ itemKey, pagePath }) {
  const [user, rows] = await Promise.all([
    currentUser(),
    sql()`
      SELECT c.id, c.parent_id, c.user_id, c.body, c.deleted_at, c.created_at, u.handle
      FROM library_comments c LEFT JOIN users u ON u.id = c.user_id
      WHERE c.item_key = ${itemKey}
      ORDER BY c.created_at
    `,
  ]);
  const nodes = new Map(rows.map((c) => [String(c.id), { comment: c, children: [] }]));
  const roots = [];
  for (const node of nodes.values()) {
    const parent = node.comment.parent_id ? nodes.get(String(node.comment.parent_id)) : null;
    (parent ? parent.children : roots).push(node);
  }
  roots.reverse(); // newest threads first; replies stay chronological
  const live = rows.filter((c) => !c.deleted_at).length;
  const loginHref = `/login?next=${encodeURIComponent(pagePath)}`;

  return (
    <section className="mt-5" id="comments">
      <h2 className="h5 mb-3">Comments{live ? ` (${live})` : ""}</h2>
      {user?.handle ? (
        <CommentForm itemKey={itemKey} />
      ) : (
        <p className="small"><Link href={loginHref}>Sign in</Link> to join the conversation.</p>
      )}
      {roots.length === 0 ? (
        <p className="text-secondary small">No comments yet.</p>
      ) : (
        <ul className="list-unstyled">
          {roots.map((n) => (
            <Thread key={n.comment.id} node={n} depth={0} itemKey={itemKey} user={user} loginHref={loginHref} />
          ))}
        </ul>
      )}
    </section>
  );
}
