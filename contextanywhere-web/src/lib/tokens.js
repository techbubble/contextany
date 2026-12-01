import { randomBytes } from "node:crypto";

// Secret read token for a context URL. Stored as-is so the owner can copy the
// URL again; it grants read access to one combined document and can be
// rotated at any time.
export function newToken() {
  return randomBytes(18).toString("base64url");
}

export function isTokenShape(t) {
  return /^[A-Za-z0-9_-]{24}$/.test(t);
}
