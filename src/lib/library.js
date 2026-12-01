import platform from "@/data/library.json";
import { sql } from "./db";

export function platformItems() {
  return platform;
}

export function platformItem(slug) {
  return platform.find((i) => i.slug === slug) || null;
}

export async function addCounts() {
  try {
    const rows = await sql()`SELECT item_key, adds FROM library_stats`;
    return Object.fromEntries(rows.map((r) => [r.item_key, Number(r.adds)]));
  } catch {
    return {};
  }
}

export async function galleryItems() {
  try {
    const rows = await sql()`
      SELECT li.id, li.title, li.description, li.category, li.reviewed_at,
             u.handle, u.display_name
      FROM library_items li LEFT JOIN users u ON u.id = li.author_id
      WHERE li.status = 'approved'
      ORDER BY li.reviewed_at DESC
    `;
    return rows.map((r) => ({ ...r, id: Number(r.id) }));
  } catch {
    return [];
  }
}

export async function galleryItem(id) {
  if (!/^\d+$/.test(String(id))) return null;
  const rows = await sql()`
    SELECT li.id, li.title, li.description, li.category, li.body, li.reviewed_at,
           u.handle, u.display_name
    FROM library_items li LEFT JOIN users u ON u.id = li.author_id
    WHERE li.id = ${id} AND li.status = 'approved'
  `;
  return rows[0] ? { ...rows[0], id: Number(rows[0].id) } : null;
}

// Approved items credited to a user, for the badge section on profiles.
export async function publishedBy(userId) {
  const rows = await sql()`
    SELECT li.id, li.title, li.description, li.category, li.reviewed_at,
           COALESCE(s.adds, 0) AS adds
    FROM library_items li
    LEFT JOIN library_stats s ON s.item_key = 'g:' || li.id
    WHERE li.author_id = ${userId} AND li.status = 'approved'
    ORDER BY li.reviewed_at DESC
  `;
  return rows.map((r) => ({ ...r, id: Number(r.id), adds: Number(r.adds) }));
}

export async function likeCounts() {
  try {
    const rows = await sql()`SELECT item_key, count(*)::int AS n FROM library_likes GROUP BY item_key`;
    return Object.fromEntries(rows.map((r) => [r.item_key, Number(r.n)]));
  } catch {
    return {};
  }
}

export async function likedBy(userId) {
  if (!userId) return new Set();
  const rows = await sql()`SELECT item_key FROM library_likes WHERE user_id = ${userId}`;
  return new Set(rows.map((r) => r.item_key));
}

export function isItemKey(key) {
  return /^p:[a-z0-9-]+$/.test(key) || /^g:\d+$/.test(key);
}
