import { SITE, PLACEHOLDER_NOTE } from "./config";

// The plain-text form of a library item, used by the raw .md links and the
// "Copy the full text" fallback, so both read the same.
export function libraryMarkdown({ title, description, body, sourceUrl, by }) {
  const credit = sourceUrl ? `\n\n---\nFrom the ${SITE.name} library${by ? ` by @${by}` : ""}: ${sourceUrl}` : "";
  return `# ${title}\n\n_${description}_\n\n${PLACEHOLDER_NOTE}\n\n${body}${credit}\n`;
}
