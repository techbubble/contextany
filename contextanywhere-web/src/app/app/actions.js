"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { LIMITS, CATEGORIES } from "@/lib/config";
import { validateHandle, cleanLine, cleanBody, checkSize } from "@/lib/text";
import { scanSecrets } from "@/lib/secrets";
import { newToken } from "@/lib/tokens";
import { platformItem } from "@/lib/library";
import templates from "@/data/templates.json";

function warnFor(body) {
  const hits = scanSecrets(body);
  return hits.length
    ? `Saved, but this looks like it contains a secret (${hits.join(", ")}). Anyone with the URL can read it. Remove it unless you are sure.`
    : null;
}

async function ownPersona(userId, personaId) {
  const rows = await sql()`SELECT id, name FROM personas WHERE id = ${personaId} AND user_id = ${userId}`;
  return rows[0] || null;
}

async function ownContext(userId, contextId) {
  const rows = await sql()`SELECT id, persona_id, name, description, body FROM contexts WHERE id = ${contextId} AND user_id = ${userId}`;
  return rows[0] || null;
}

function id(form, key) {
  const v = String(form.get(key) || "");
  return /^\d+$/.test(v) ? v : "0";
}

// ---- Profile ---------------------------------------------------------------

export async function welcomeAction(prev, form) {
  const user = await requireUser("/app/welcome", { allowNoHandle: true });
  const { handle, error } = validateHandle(form.get("handle"));
  if (error) return { error };
  const displayName = cleanLine(form.get("display_name"), LIMITS.nameMaxChars);
  const personaName = cleanLine(form.get("persona"), LIMITS.nameMaxChars) || "Work";
  const taken = await sql()`SELECT 1 FROM users WHERE handle = ${handle} AND id <> ${user.id}`;
  if (taken.length) return { error: "That handle is taken." };
  await sql().transaction((tx) => [
    tx`UPDATE users SET handle = ${handle}, display_name = ${displayName}, updated_at = now(),
         global_body = CASE WHEN global_body = '' THEN ${templates["about-me"] || ""} ELSE global_body END
       WHERE id = ${user.id}`,
    tx`INSERT INTO personas (user_id, name)
       SELECT ${user.id}, ${personaName}
       WHERE NOT EXISTS (SELECT 1 FROM personas WHERE user_id = ${user.id})`,
  ]);
  revalidatePath("/", "layout");
  const next = String(form.get("next") || "/app");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/app");
}

export async function saveProfileAction(prev, form) {
  const user = await requireUser();
  const displayName = cleanLine(form.get("display_name"), LIMITS.nameMaxChars);
  const body = cleanBody(form.get("body"));
  const tooBig = checkSize("global", body);
  if (tooBig) return { error: tooBig };
  await sql()`UPDATE users SET display_name = ${displayName}, global_body = ${body}, updated_at = now() WHERE id = ${user.id}`;
  revalidatePath("/app");
  return { ok: "Saved.", warning: warnFor(body), at: Date.now() };
}

// ---- Personas --------------------------------------------------------------

export async function createPersonaAction(form) {
  const user = await requireUser();
  const name = cleanLine(form.get("name"), LIMITS.nameMaxChars);
  if (!name) return;
  const count = await sql()`SELECT count(*)::int AS n FROM personas WHERE user_id = ${user.id}`;
  if (count[0].n >= LIMITS.personasPerUser) return;
  const rows = await sql()`INSERT INTO personas (user_id, name) VALUES (${user.id}, ${name}) RETURNING id`;
  redirect(`/app/p/${rows[0].id}`);
}

export async function savePersonaAction(prev, form) {
  const user = await requireUser();
  const persona = await ownPersona(user.id, id(form, "persona_id"));
  if (!persona) return { error: "Persona not found." };
  const name = cleanLine(form.get("name"), LIMITS.nameMaxChars);
  if (!name) return { error: "Give the persona a name." };
  const body = cleanBody(form.get("body"));
  const tooBig = checkSize("persona", body);
  if (tooBig) return { error: tooBig };
  await sql()`UPDATE personas SET name = ${name}, body = ${body}, updated_at = now() WHERE id = ${persona.id}`;
  revalidatePath("/app", "layout");
  return { ok: "Saved.", warning: warnFor(body), at: Date.now() };
}

export async function deletePersonaAction(form) {
  const user = await requireUser();
  const count = await sql()`SELECT count(*)::int AS n FROM personas WHERE user_id = ${user.id}`;
  if (count[0].n <= 1) return; // a profile keeps at least one persona
  await sql()`DELETE FROM personas WHERE id = ${id(form, "persona_id")} AND user_id = ${user.id}`;
  revalidatePath("/app", "layout");
  redirect("/app");
}

// ---- Named contexts --------------------------------------------------------

export async function createContextAction(form) {
  const user = await requireUser();
  const persona = await ownPersona(user.id, id(form, "persona_id"));
  if (!persona) return;
  const name = cleanLine(form.get("name"), LIMITS.nameMaxChars);
  if (!name) return;
  const count = await sql()`SELECT count(*)::int AS n FROM contexts WHERE persona_id = ${persona.id}`;
  if (count[0].n >= LIMITS.contextsPerPersona) return;
  const rows = await sql()`
    INSERT INTO contexts (user_id, persona_id, name, token)
    VALUES (${user.id}, ${persona.id}, ${name}, ${newToken()})
    RETURNING id
  `;
  redirect(`/app/c/${rows[0].id}`);
}

export async function saveContextAction(prev, form) {
  const user = await requireUser();
  const ctx = await ownContext(user.id, id(form, "context_id"));
  if (!ctx) return { error: "Context not found." };
  const name = cleanLine(form.get("name"), LIMITS.nameMaxChars);
  if (!name) return { error: "Give the context a name." };
  const description = cleanLine(form.get("description"), LIMITS.descriptionMaxChars);
  const body = cleanBody(form.get("body"));
  const tooBig = checkSize("named", body);
  if (tooBig) return { error: tooBig };
  await sql()`
    UPDATE contexts SET name = ${name}, description = ${description}, body = ${body}, updated_at = now()
    WHERE id = ${ctx.id}
  `;
  revalidatePath("/app", "layout");
  return { ok: "Saved.", warning: warnFor(body), at: Date.now() };
}

export async function rotateTokenAction(form) {
  const user = await requireUser();
  const cid = id(form, "context_id");
  await sql()`UPDATE contexts SET token = ${newToken()}, token_created_at = now() WHERE id = ${cid} AND user_id = ${user.id}`;
  revalidatePath(`/app/c/${cid}`);
}

export async function moveContextAction(form) {
  const user = await requireUser();
  const ctx = await ownContext(user.id, id(form, "context_id"));
  const persona = await ownPersona(user.id, id(form, "persona_id"));
  if (!ctx || !persona) return;
  await sql()`UPDATE contexts SET persona_id = ${persona.id}, updated_at = now() WHERE id = ${ctx.id}`;
  revalidatePath("/app", "layout");
}

export async function deleteContextAction(form) {
  const user = await requireUser();
  const rows = await sql()`DELETE FROM contexts WHERE id = ${id(form, "context_id")} AND user_id = ${user.id} RETURNING persona_id`;
  revalidatePath("/app", "layout");
  redirect(rows[0] ? `/app/p/${rows[0].persona_id}` : "/app");
}

// ---- Library ---------------------------------------------------------------

// Snapshots the named context's current text into the moderation queue.
// Only the named context is submitted, never the global or persona layers.
export async function submitToLibraryAction(prev, form) {
  const user = await requireUser();
  const ctx = await ownContext(user.id, id(form, "context_id"));
  if (!ctx) return { error: "Context not found." };
  const category = String(form.get("category") || "");
  if (!CATEGORIES.includes(category)) return { error: "Pick a category." };
  const title = cleanLine(form.get("title") || ctx.name, LIMITS.nameMaxChars);
  const description = cleanLine(form.get("description") || ctx.description, LIMITS.descriptionMaxChars);
  if (!description) return { error: "Add a one-line description so people know what it does." };
  if (ctx.body.trim().length < 200) return { error: "The context is too short to publish. Aim for at least a few paragraphs of guidance." };
  const hits = scanSecrets(`${title}\n${description}\n${ctx.body}`);
  if (hits.length) return { error: `Blocked: this looks like it contains a secret (${hits.join(", ")}). Remove it before submitting.` };

  // One pending submission per source context; resubmitting replaces it.
  const pending = await sql()`
    SELECT id FROM library_items WHERE source_context_id = ${ctx.id} AND author_id = ${user.id} AND status = 'pending'
  `;
  if (pending[0]) {
    await sql()`
      UPDATE library_items SET title = ${title}, description = ${description}, category = ${category},
        body = ${ctx.body}, updated_at = now(), created_at = now()
      WHERE id = ${pending[0].id}
    `;
  } else {
    await sql()`
      INSERT INTO library_items (author_id, source_context_id, title, description, category, body)
      VALUES (${user.id}, ${ctx.id}, ${title}, ${description}, ${category}, ${ctx.body})
    `;
  }
  revalidatePath("/app", "layout");
  return { ok: "Submitted for review. A snapshot of the current text was sent; later edits will not change it." };
}

export async function withdrawSubmissionAction(form) {
  const user = await requireUser();
  await sql()`DELETE FROM library_items WHERE id = ${id(form, "item_id")} AND author_id = ${user.id} AND status = 'pending'`;
  revalidatePath("/app", "layout");
}

// Copies a library item into one of the user's personas as a new named context.
export async function addToPersonaAction(form) {
  const key = String(form.get("item_key") || "");
  const user = await requireUser(key.startsWith("p:") ? `/library/${key.slice(2)}` : `/gallery/${key.slice(2)}`);
  const persona = await ownPersona(user.id, id(form, "persona_id"));
  if (!persona) return;

  let item = null;
  if (key.startsWith("p:")) {
    item = platformItem(key.slice(2));
  } else if (/^g:\d+$/.test(key)) {
    const rows = await sql()`SELECT title, description, body FROM library_items WHERE id = ${key.slice(2)} AND status = 'approved'`;
    item = rows[0] || null;
  }
  if (!item) return;

  const rows = await sql()`
    INSERT INTO contexts (user_id, persona_id, name, description, body, token, source_key)
    VALUES (${user.id}, ${persona.id}, ${item.title}, ${item.description}, ${item.body}, ${newToken()}, ${key})
    RETURNING id
  `;
  await sql()`
    INSERT INTO library_stats (item_key, adds) VALUES (${key}, 1)
    ON CONFLICT (item_key) DO UPDATE SET adds = library_stats.adds + 1
  `;
  revalidatePath("/", "layout");
  redirect(`/app/c/${rows[0].id}`);
}
