import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sql } from "./db";

const COOKIE = "ca_session";
const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s || "contextanywhere-dev-secret");
}

export function isAdminEmail(email) {
  const list = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(String(email).toLowerCase());
}

export async function createSession(userId) {
  const token = await new SignJWT({ uid: Number(userId) })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, { ...COOKIE_OPTS, maxAge: 60 * 60 * 24 * 30 });
}

export async function destroySession() {
  const jar = await cookies();
  jar.set(COOKIE, "", { ...COOKIE_OPTS, maxAge: 0 });
}

async function sessionUserId() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    const uid = Number(payload.uid);
    return Number.isInteger(uid) && uid > 0 ? uid : null;
  } catch {
    return null;
  }
}

export async function currentUser() {
  const uid = await sessionUserId();
  if (uid == null) return null;
  const rows = await sql()`
    SELECT id, email, handle, display_name FROM users WHERE id = ${uid}
  `;
  const u = rows[0];
  if (!u) return null;
  return {
    id: Number(u.id),
    email: u.email,
    handle: u.handle,
    displayName: u.display_name,
    isAdmin: isAdminEmail(u.email),
  };
}

// For pages and actions that need a signed-in user with a handle.
export async function requireUser(next = "/app", { allowNoHandle = false } = {}) {
  const user = await currentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (!user.handle && !allowNoHandle) redirect("/app/welcome");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser("/admin");
  if (!user.isAdmin) redirect("/");
  return user;
}
