// Pure helpers shared by pages, actions and tests.
import { LIMITS } from "./config";

const RESERVED_HANDLES = new Set([
  "admin", "api", "app", "c", "g", "l", "u", "library", "gallery", "login",
  "logout", "signin", "signup", "settings", "help", "about", "privacy", "terms",
  "support", "contextany", "contextanywhere", "root", "system", "official", "staff", "mod",
  "moderator", "platform", "www", "mail", "static", "public",
]);

export function validateHandle(raw) {
  const handle = String(raw || "").trim().toLowerCase();
  if (!/^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(handle)) {
    return { error: "Handle must be 3-30 characters: lowercase letters, numbers and hyphens, not starting or ending with a hyphen." };
  }
  if (handle.includes("--")) return { error: "Handle cannot contain two hyphens in a row." };
  if (RESERVED_HANDLES.has(handle)) return { error: "That handle is reserved." };
  return { handle };
}

export function cleanLine(raw, max) {
  return String(raw || "").replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanBody(raw) {
  return String(raw || "").replace(/\r\n/g, "\n").replace(/\s+$/g, "");
}

// Per-layer caps keep every combined document under the overall cap.
export function checkSize(kind, body) {
  const cap = LIMITS.layerMaxChars[kind];
  if (body.length > cap) {
    return `This ${kind} context is ${body.length.toLocaleString("en-US")} characters; the limit is ${cap.toLocaleString("en-US")}. Condense it or split it into separate named contexts.`;
  }
  return null;
}

export function formatChars(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}
