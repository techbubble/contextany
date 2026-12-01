import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";
import { CATEGORIES } from "@/lib/config";
import { scanSecrets } from "@/lib/secrets";
import ContextDoc from "@/components/ContextDoc";
import SubmitButton from "@/components/SubmitButton";
import { approveAction, rejectAction, removeAction } from "./actions";

export const metadata = { title: "Moderation" };

export default async function AdminPage() {
  await requireAdmin();
  const [pending, approved, stats] = await Promise.all([
    sql()`
      SELECT li.id, li.title, li.description, li.category, li.body, li.created_at, u.handle, u.email
      FROM library_items li LEFT JOIN users u ON u.id = li.author_id
      WHERE li.status = 'pending' ORDER BY li.created_at
    `,
    sql()`
      SELECT li.id, li.title, li.category, li.reviewed_at, u.handle
      FROM library_items li LEFT JOIN users u ON u.id = li.author_id
      WHERE li.status = 'approved' ORDER BY li.reviewed_at DESC LIMIT 50
    `,
    sql()`
      SELECT (SELECT count(*)::int FROM users) AS users,
             (SELECT count(*)::int FROM contexts) AS contexts,
             (SELECT coalesce(sum(fetch_count), 0)::int FROM contexts) AS fetches
    `,
  ]);
  const s = stats[0];

  return (
    <>
      <h1 className="h3 mb-3">Moderation</h1>
      <div className="d-flex flex-wrap gap-4 small text-secondary mb-4">
        <span>{s.users} users</span>
        <span>{s.contexts} named contexts</span>
        <span>{s.fetches} URL fetches</span>
      </div>

      <h2 className="h5">Queue ({pending.length})</h2>
      {pending.length === 0 && <p className="text-secondary">Nothing waiting.</p>}
      {pending.map((p) => {
        const hits = scanSecrets(p.body);
        return (
          <section key={p.id} className="card mb-4">
            <div className="card-body">
              <div className="small text-secondary mb-2">
                Submitted by @{p.handle || "unknown"} on {new Date(p.created_at).toLocaleString("en-US")} &middot; {p.body.length.toLocaleString("en-US")} characters
              </div>
              {hits.length > 0 && <div className="alert alert-danger py-2 small">Possible secret: {hits.join(", ")}</div>}
              <div className="mb-3"><ContextDoc label="Submission" meta={p.title} scroll>{p.body}</ContextDoc></div>
              <form action={approveAction} className="row g-2 align-items-end">
                <input type="hidden" name="item_id" value={p.id} />
                <div className="col-md-4">
                  <label className="form-label small mb-1">Title</label>
                  <input className="form-control form-control-sm" name="title" defaultValue={p.title} maxLength={80} required />
                </div>
                <div className="col-md-5">
                  <label className="form-label small mb-1">Description</label>
                  <input className="form-control form-control-sm" name="description" defaultValue={p.description} maxLength={160} />
                </div>
                <div className="col-md-3">
                  <label className="form-label small mb-1">Category</label>
                  <select className="form-select form-select-sm" name="category" defaultValue={p.category}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-12">
                  <SubmitButton className="btn btn-success btn-sm" pendingText="Approving...">Approve and publish</SubmitButton>
                </div>
              </form>
              <form action={rejectAction} className="input-group input-group-sm mt-3">
                <input type="hidden" name="item_id" value={p.id} />
                <input className="form-control" name="reason" placeholder="Reason shown to the author" maxLength={300} />
                <SubmitButton className="btn btn-outline-danger" pendingText="Rejecting...">Reject</SubmitButton>
              </form>
            </div>
          </section>
        );
      })}

      <h2 className="h5 mt-5">Published user contexts</h2>
      {approved.length === 0 ? (
        <p className="text-secondary">None yet.</p>
      ) : (
        <ul className="list-group">
          {approved.map((a) => (
            <li key={a.id} className="list-group-item d-flex justify-content-between align-items-center gap-2">
              <span>
                <Link href={`/gallery/${a.id}`}>{a.title}</Link>
                <span className="small text-secondary ms-2">{a.category} &middot; @{a.handle || "former member"}</span>
              </span>
              <form action={removeAction}>
                <input type="hidden" name="item_id" value={a.id} />
                <SubmitButton className="btn btn-outline-danger btn-sm" pendingText="Removing..." confirm="Remove from the public gallery?">
                  Remove
                </SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
