"use server";

import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { rateLimit } from "@/lib/ratelimit";
import { currentUser } from "@/lib/auth";
import { isItemKey, platformItem } from "@/lib/library";

// Toggles the signed-in user's like on a library item.
export async function toggleLikeAction(itemKey) {
  const user = await currentUser();
  if (!user) return { login: true };
  if (!isItemKey(itemKey)) return { error: true };
  if (itemKey.startsWith("p:") && !platformItem(itemKey.slice(2))) return { error: true };
  if (itemKey.startsWith("g:")) {
    const ok = await sql()`SELECT 1 FROM library_items WHERE id = ${itemKey.slice(2)} AND status = 'approved'`;
    if (!ok.length) return { error: true };
  }
  const removed = await sql()`DELETE FROM library_likes WHERE user_id = ${user.id} AND item_key = ${itemKey} RETURNING 1`;
  if (!removed.length) {
    await sql()`INSERT INTO library_likes (user_id, item_key) VALUES (${user.id}, ${itemKey}) ON CONFLICT DO NOTHING`;
  }
  const [{ n }] = await sql()`SELECT count(*)::int AS n FROM library_likes WHERE item_key = ${itemKey}`;
  return { liked: removed.length === 0, count: Number(n) };
}

const COMMENT_MAX = 2000;

async function itemExists(itemKey) {
  if (!isItemKey(itemKey)) return false;
  if (itemKey.startsWith("p:")) return !!platformItem(itemKey.slice(2));
  const ok = await sql()`SELECT 1 FROM library_items WHERE id = ${itemKey.slice(2)} AND status = 'approved'`;
  return ok.length > 0;
}

// Adds a comment or a reply (parentId) to a public library item.
export async function addCommentAction(prev, form) {
  const user = await currentUser();
  if (!user?.handle) return { error: "Sign in to comment." };
  const itemKey = String(form.get("item_key") || "");
  const parentRaw = String(form.get("parent_id") || "");
  const parentId = /^\d+$/.test(parentRaw) ? parentRaw : null;
  const body = String(form.get("body") || "").replace(/\r\n/g, "\n").trim();
  if (!body) return { error: "Write something first." };
  if (body.length > COMMENT_MAX) return { error: `Keep comments under ${COMMENT_MAX} characters.` };
  if (!(await itemExists(itemKey))) return { error: "That context is not available." };
  if (!(await rateLimit(`comment:${user.id}`, 10, 600))) return { error: "You are commenting too fast. Try again in a few minutes." };
  if (parentId) {
    const parent = await sql()`SELECT 1 FROM library_comments WHERE id = ${parentId} AND item_key = ${itemKey}`;
    if (!parent.length) return { error: "That comment no longer exists." };
  }
  await sql()`INSERT INTO library_comments (item_key, user_id, parent_id, body) VALUES (${itemKey}, ${user.id}, ${parentId}, ${body})`;
  revalidatePath(itemKey.startsWith("p:") ? `/library/${itemKey.slice(2)}` : `/gallery/${itemKey.slice(2)}`);
  return { ok: true, at: Date.now() };
}

// Authors and admins can delete; replies stay, the body is hidden.
export async function deleteCommentAction(form) {
  const user = await currentUser();
  if (!user) return;
  const id = String(form.get("comment_id") || "");
  if (!/^\d+$/.test(id)) return;
  const rows = user.isAdmin
    ? await sql()`UPDATE library_comments SET deleted_at = now(), body = '' WHERE id = ${id} RETURNING item_key`
    : await sql()`UPDATE library_comments SET deleted_at = now(), body = '' WHERE id = ${id} AND user_id = ${user.id} RETURNING item_key`;
  const key = rows[0]?.item_key;
  if (key) revalidatePath(key.startsWith("p:") ? `/library/${key.slice(2)}` : `/gallery/${key.slice(2)}`);
}
