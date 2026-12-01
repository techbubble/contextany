import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { LIMITS } from "@/lib/config";
import { publishedBy } from "@/lib/library";
import LayerEditor from "@/components/LayerEditor";
import PublishedBadge from "@/components/PublishedBadge";
import SubmitButton from "@/components/SubmitButton";
import { saveProfileAction, createPersonaAction, withdrawSubmissionAction } from "./actions";

export const metadata = { title: "My Contexts" };

export default async function AppHome() {
  const user = await requireUser();
  const [profileRows, personas, submissions, published] = await Promise.all([
    sql()`SELECT display_name, global_body FROM users WHERE id = ${user.id}`,
    sql()`
      SELECT p.id, p.name, p.body, count(c.id)::int AS contexts
      FROM personas p LEFT JOIN contexts c ON c.persona_id = p.id
      WHERE p.user_id = ${user.id}
      GROUP BY p.id ORDER BY p.created_at
    `,
    sql()`
      SELECT id, title, status, reject_reason, created_at FROM library_items
      WHERE author_id = ${user.id} AND status IN ('pending', 'rejected')
      ORDER BY created_at DESC LIMIT 20
    `,
    publishedBy(user.id),
  ]);
  const profile = profileRows[0];

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <h1 className="h3 mb-1">About me</h1>
        <p className="text-secondary small">
          Your global context. It is included at the top of every context URL you share, in every persona.
        </p>
        <LayerEditor
          action={saveProfileAction}
          nameField={null}
          extraFields={
            <div className="mb-3">
              <label className="form-label" htmlFor="display_name">Display name</label>
              <input className="form-control" id="display_name" name="display_name" defaultValue={profile.display_name} maxLength={80} />
            </div>
          }
          body={profile.global_body}
          maxChars={LIMITS.layerMaxChars.global}
          placeholder={"## Who I am\n\n## How I like to work\n\n## Things to always keep in mind"}
        />
      </div>
      <div className="col-lg-5">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h2 className="h4 mb-0">Personas</h2>
          <span className="small text-secondary">@{user.handle}</span>
        </div>
        <div className="list-group mb-3">
          {personas.map((p) => (
            <Link key={p.id} href={`/app/p/${p.id}`} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
              <span>
                <span className="fw-semibold">{p.name}</span>
                <span className="d-block small text-secondary">
                  {p.body.trim() ? `${p.body.length.toLocaleString("en-US")} characters` : "No persona context yet"}
                </span>
              </span>
              <span className="badge rounded-pill text-bg-primary">{p.contexts}</span>
            </Link>
          ))}
        </div>
        <form action={createPersonaAction} className="input-group mb-4">
          <input className="form-control" name="name" placeholder="New persona name" maxLength={80} required />
          <SubmitButton className="btn btn-outline-primary" pendingText="Adding...">Add persona</SubmitButton>
        </form>

        <PublishedBadge items={published} own />

        {submissions.length > 0 && (
          <section className="mb-4">
            <h2 className="h6">Library submissions</h2>
            <ul className="list-group">
              {submissions.map((s) => (
                <li key={s.id} className="list-group-item">
                  <div className="d-flex justify-content-between align-items-center gap-2">
                    <span className="fw-semibold">{s.title}</span>
                    <span className={`badge ${s.status === "pending" ? "text-bg-secondary" : "text-bg-danger"}`}>
                      {s.status === "pending" ? "In review" : "Not approved"}
                    </span>
                  </div>
                  {s.reject_reason && <div className="small text-secondary mt-1">{s.reject_reason}</div>}
                  {s.status === "pending" && (
                    <form action={withdrawSubmissionAction} className="mt-1">
                      <input type="hidden" name="item_id" value={s.id} />
                      <SubmitButton className="btn btn-link btn-sm p-0" pendingText="Withdrawing...">Withdraw</SubmitButton>
                    </form>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
