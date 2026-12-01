"use server";

import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES, LIMITS } from "@/lib/config";
import { cleanLine } from "@/lib/text";

function itemId(form) {
  const v = String(form.get("item_id") || "");
  return /^\d+$/.test(v) ? v : "0";
}

export async function approveAction(form) {
  const admin = await requireAdmin();
  const category = String(form.get("category") || "");
  const title = cleanLine(form.get("title"), LIMITS.nameMaxChars);
  const description = cleanLine(form.get("description"), LIMITS.descriptionMaxChars);
  if (!CATEGORIES.includes(category) || !title) return;
  await sql()`
    UPDATE library_items
    SET status = 'approved', title = ${title}, description = ${description}, category = ${category},
        reviewed_by = ${admin.id}, reviewed_at = now(), reject_reason = NULL, updated_at = now()
    WHERE id = ${itemId(form)} AND status = 'pending'
  `;
  revalidatePath("/", "layout");
}

export async function rejectAction(form) {
  const admin = await requireAdmin();
  const reason = cleanLine(form.get("reason"), 300) || "Did not meet the library's quality or safety bar.";
  await sql()`
    UPDATE library_items
    SET status = 'rejected', reject_reason = ${reason}, reviewed_by = ${admin.id}, reviewed_at = now(), updated_at = now()
    WHERE id = ${itemId(form)} AND status = 'pending'
  `;
  revalidatePath("/admin");
}

export async function removeAction(form) {
  const admin = await requireAdmin();
  await sql()`
    UPDATE library_items SET status = 'removed', reviewed_by = ${admin.id}, reviewed_at = now(), updated_at = now()
    WHERE id = ${itemId(form)} AND status = 'approved'
  `;
  revalidatePath("/", "layout");
}
