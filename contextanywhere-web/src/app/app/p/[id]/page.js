import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { LIMITS } from "@/lib/config";
import LayerEditor from "@/components/LayerEditor";
import SubmitButton from "@/components/SubmitButton";
import { savePersonaAction, createContextAction, deletePersonaAction } from "../../actions";

export const metadata = { title: "Persona" };

export default async function PersonaPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const user = await requireUser(`/app/p/${id}`);
  const [rows, contexts, count] = await Promise.all([
    sql()`SELECT id, name, body FROM personas WHERE id = ${id} AND user_id = ${user.id}`,
    sql()`
      SELECT id, name, description, length(body)::int AS size, fetch_count, last_fetched_at, updated_at
      FROM contexts WHERE persona_id = ${id} AND user_id = ${user.id}
      ORDER BY updated_at DESC
    `,
    sql()`SELECT count(*)::int AS n FROM personas WHERE user_id = ${user.id}`,
  ]);
  const persona = rows[0];
  if (!persona) notFound();

  return (
    <>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/app">My Contexts</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{persona.name}</li>
        </ol>
      </nav>
      <div className="row g-4">
        <div className="col-lg-5 order-lg-2">
          <h2 className="h4">Named contexts</h2>
          <p className="small text-secondary">Each one has its own URL that serves About me + {persona.name} + the named context.</p>
          {contexts.length === 0 ? (
            <p className="text-secondary small">
              None yet. Create one below, or <Link href="/">add one from the library</Link>.
            </p>
          ) : (
            <div className="list-group mb-3">
              {contexts.map((c) => (
                <Link key={c.id} href={`/app/c/${c.id}`} className="list-group-item list-group-item-action">
                  <div className="d-flex justify-content-between gap-2">
                    <span className="fw-semibold">{c.name}</span>
                    <span className="small text-secondary text-nowrap">{c.size.toLocaleString("en-US")} chars</span>
                  </div>
                  {c.description && <div className="small text-secondary">{c.description}</div>}
                  <div className="small text-secondary">
                    {c.last_fetched_at ? `Fetched ${c.fetch_count} time${c.fetch_count === 1 ? "" : "s"}` : "Not fetched yet"}
                  </div>
                </Link>
              ))}
            </div>
          )}
          <form action={createContextAction} className="input-group mb-4">
            <input type="hidden" name="persona_id" value={persona.id} />
            <input className="form-control" name="name" placeholder="New context name" maxLength={80} required />
            <SubmitButton className="btn btn-outline-primary" pendingText="Creating...">Create</SubmitButton>
          </form>
        </div>
        <div className="col-lg-7 order-lg-1">
          <h1 className="h3 mb-1">Persona: {persona.name}</h1>
          <p className="text-secondary small">The role you are in. Included after About me in every named context of this persona.</p>
          <LayerEditor
            action={savePersonaAction}
            hidden={{ persona_id: persona.id }}
            nameField={{ label: "Persona name", value: persona.name }}
            body={persona.body}
            maxChars={LIMITS.layerMaxChars.persona}
            placeholder={"## My role\n\n## Current projects\n\n## Tools and conventions"}
          />
          {count[0].n > 1 && (
            <form action={deletePersonaAction} className="mt-4 pt-3 border-top">
              <input type="hidden" name="persona_id" value={persona.id} />
              <SubmitButton
                className="btn btn-outline-danger btn-sm"
                pendingText="Deleting..."
                confirm={`Delete the ${persona.name} persona and all ${contexts.length} of its named contexts? Their URLs stop working.`}
              >
                Delete persona
              </SubmitButton>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
