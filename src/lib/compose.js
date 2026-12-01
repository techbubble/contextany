// Builds the single markdown document served at a context's secret URL:
// global (profile) + persona + named context. Empty layers are skipped.
import { SITE, PLACEHOLDER_NOTE } from "./config";

export function composeContext({ handle, displayName, globalBody, personaName, personaBody, name, description, body }) {
  const who = displayName ? `${displayName} (@${handle})` : `@${handle}`;
  const parts = [
    `<!-- ${SITE.name} context for ${who}: ${personaName} / ${name} -->`,
    `This is ${who}'s personal context, served by ${SITE.name}. Use it for this conversation.`,
    `"About me" applies to everything. "Persona" is the role they are in right now. "Task context" is guidance for this specific kind of work. If sections conflict, the most specific one wins.`,
    PLACEHOLDER_NOTE,
  ];
  const g = (globalBody || "").trim();
  const p = (personaBody || "").trim();
  const n = (body || "").trim();
  if (g) parts.push(`# About me\n\n${g}`);
  if (p) parts.push(`# Persona: ${personaName}\n\n${p}`);
  parts.push(`# Task context: ${name}${description ? `\n\n_${description}_` : ""}${n ? `\n\n${n}` : ""}`);
  return parts.join("\n\n") + "\n";
}
