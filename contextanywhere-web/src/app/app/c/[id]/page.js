import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { LIMITS, CATEGORIES } from "@/lib/config";
import { composeContext } from "@/lib/compose";
import { baseUrl } from "@/lib/url";
import LayerEditor from "@/components/LayerEditor";
import UseInChat from "@/components/UseInChat";
import SubmitButton from "@/components/SubmitButton";
import SubmitToLibrary from "@/components/SubmitToLibrary";
import ContextDoc from "@/components/ContextDoc";
import { saveContextAction, rotateTokenAction, deleteContextAction, moveContextAction } from "../../actions";

export const metadata = { title: "Context" };

export default async function ContextPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const user = await requireUser(`/app/c/${id}`);
  const rows = await sql()`
    SELECT c.id, c.name, c.description, c.body, c.token, c.token_created_at, c.fetch_count,
           c.last_fetched_at, c.source_key, c.persona_id,
           p.name AS persona_name, p.body AS persona_body, u.global_body, u.display_name
    FROM contexts c
    JOIN personas p ON p.id = c.persona_id
    JOIN users u ON u.id = c.user_id
    WHERE c.id = ${id} AND c.user_id = ${user.id}
  `;
  const c = rows[0];
  if (!c) notFound();
  const [personas, pending] = await Promise.all([
    sql()`SELECT id, name FROM personas WHERE user_id = ${user.id} ORDER BY created_at`,
    sql()`SELECT 1 FROM library_items WHERE source_context_id = ${c.id} AND status = 'pending'`,
  ]);

  const url = `${await baseUrl()}/c/${c.token}.md`;
  const combined = composeContext({
    handle: user.handle,
    displayName: c.display_name,
    globalBody: c.global_body,
    personaName: c.persona_name,
    personaBody: c.persona_body,
    name: c.name,
    description: c.description,
    body: c.body,
  });

  return (
    <>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/app">My Contexts</Link></li>
          <li className="breadcrumb-item"><Link href={`/app/p/${c.persona_id}`}>{c.persona_name}</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{c.name}</li>
        </ol>
      </nav>
      <div className="row g-4">
        <div className="col-lg-7">
          <LayerEditor
            action={saveContextAction}
            hidden={{ context_id: c.id }}
            nameField={{ label: "Name", value: c.name }}
            descriptionField={{ label: "One-line description", value: c.description, placeholder: "What this context makes the AI do" }}
            body={c.body}
            maxChars={LIMITS.layerMaxChars.named}
            placeholder={"## Goal\n\n## Rules\n\n## Output format"}
          />
        </div>
        <div className="col-lg-5">
          <UseInChat url={url} fullText={combined} title="Use it in any AI chat" privateNote />
          <div className="d-flex justify-content-between align-items-center small text-secondary mb-4">
            <span>
              {c.last_fetched_at
                ? `Opened by an AI ${c.fetch_count} time${c.fetch_count === 1 ? "" : "s"}, last ${new Date(c.last_fetched_at).toLocaleString("en-US")}`
                : "Not opened by an AI yet"}
            </span>
            <form action={rotateTokenAction}>
              <input type="hidden" name="context_id" value={c.id} />
              <SubmitButton className="btn btn-link btn-sm p-0" pendingText="Replacing..." confirm="Replace the link? The current one stops working immediately.">
                Replace link
              </SubmitButton>
            </form>
          </div>

          <details className="mb-4">
            <summary className="fw-semibold small">Preview combined document ({combined.length.toLocaleString("en-US")} characters)</summary>
            <div className="mt-2"><ContextDoc label="Combined document" scroll>{combined}</ContextDoc></div>
          </details>

          <section className="mb-4">
            <SubmitToLibrary
              contextId={c.id}
              name={c.name}
              description={c.description}
              categories={CATEGORIES}
              pending={pending.length > 0}
            />
          </section>

          <section className="border-top pt-3 d-flex flex-wrap gap-3 align-items-center">
            {personas.length > 1 && (
              <form action={moveContextAction} className="d-flex gap-2 align-items-center">
                <input type="hidden" name="context_id" value={c.id} />
                <select name="persona_id" className="form-select form-select-sm" defaultValue={c.persona_id} aria-label="Move to persona">
                  {personas.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <SubmitButton className="btn btn-outline-secondary btn-sm text-nowrap" pendingText="Moving...">Move</SubmitButton>
              </form>
            )}
            <form action={deleteContextAction}>
              <input type="hidden" name="context_id" value={c.id} />
              <SubmitButton className="btn btn-outline-danger btn-sm" pendingText="Deleting..." confirm="Delete this context? Its URL stops working.">
                Delete
              </SubmitButton>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}
