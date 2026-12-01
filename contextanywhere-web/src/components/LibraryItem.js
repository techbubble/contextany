import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { baseUrl } from "@/lib/url";
import ContextDoc from "./ContextDoc";
import UseInChat from "./UseInChat";
import { libraryMarkdown } from "@/lib/library-markdown";
import SubmitButton from "./SubmitButton";
import LikeButton from "./LikeButton";
import { CopyIcon } from "./Icons";
import { likeCounts, likedBy } from "@/lib/library";
import Comments from "./Comments";
import { addToPersonaAction } from "@/app/app/actions";

// Shared page body for platform and gallery items.
export default async function LibraryItem({ itemKey, title, description, category, body, rawPath, pagePath, author, adds, backHref }) {
  const user = await currentUser();
  const personas = user?.handle
    ? await sql()`SELECT id, name FROM personas WHERE user_id = ${user.id} ORDER BY created_at`
    : [];
  const rawUrl = `${await baseUrl()}${rawPath}`;
  const [likes, mine] = await Promise.all([likeCounts(), likedBy(user?.id)]);

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <Link href={backHref} className="small text-decoration-none">&larr; Library</Link>
        <div className="mt-3 mb-1">
          <span className="ca-kicker"><span className="ca-chev" aria-hidden="true" />{category}</span>
        </div>
        <h1 className="h3">{title}</h1>
        <p className="text-secondary">{description}</p>
        <div className="d-flex align-items-center gap-3 small text-secondary">
          {author}
          <span title="Times copied"><CopyIcon /> {adds}</span>
          <LikeButton itemKey={itemKey} count={likes[itemKey] || 0} liked={mine.has(itemKey)} />
        </div>
        <div className="mt-3">
          <UseInChat url={rawUrl} fullText={libraryMarkdown({ title, description, body })} wide />
        </div>
        <div className="mt-3">
          <ContextDoc meta={`${body.length.toLocaleString("en-US")} characters`}>{body}</ContextDoc>
        </div>
        <Comments itemKey={itemKey} pagePath={pagePath} />
      </div>
      <div className="col-lg-4">
        <section className="card mb-3">
          <div className="card-body">
            <h2 className="h6">Save a copy to customize</h2>
            <p className="small text-secondary">
              Copies it into one of your personas so you can edit it and get a private link that includes your About me.
            </p>
            {!user ? (
              <Link href={`/login?next=${encodeURIComponent(pagePath)}`} className="btn btn-primary w-100">
                Sign in to add
              </Link>
            ) : personas.length === 0 ? (
              <Link href="/app/welcome" className="btn btn-primary w-100">Finish setting up your profile</Link>
            ) : (
              <form action={addToPersonaAction}>
                <input type="hidden" name="item_key" value={itemKey} />
                {personas.length > 1 ? (
                  <select name="persona_id" className="form-select mb-2" aria-label="Persona">
                    {personas.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                ) : (
                  <input type="hidden" name="persona_id" value={personas[0].id} />
                )}
                <SubmitButton className="btn btn-primary w-100" pendingText="Adding...">
                  Add to {personas.length > 1 ? "persona" : personas[0].name}
                </SubmitButton>
              </form>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
