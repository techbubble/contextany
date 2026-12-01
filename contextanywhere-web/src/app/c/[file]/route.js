import { sql } from "@/lib/db";
import { composeContext } from "@/lib/compose";
import { isTokenShape } from "@/lib/tokens";
import { rateLimit } from "@/lib/ratelimit";
import { markdownResponse, clientIp } from "@/lib/markdown-response";

export const dynamic = "force-dynamic";

// Secret context URL: /c/{token}.md serves global + persona + named.
export async function GET(request, { params }) {
  const { file } = await params;
  const token = file.endsWith(".md") ? file.slice(0, -3) : file;
  if (!isTokenShape(token)) return new Response("Not found", { status: 404 });

  if (!(await rateLimit(`c:${clientIp(request)}`, 120, 60))) {
    return new Response("Too many requests", { status: 429, headers: { "Retry-After": "60" } });
  }

  const rows = await sql()`
    UPDATE contexts SET fetch_count = fetch_count + 1, last_fetched_at = now()
    WHERE token = ${token}
    RETURNING id, name, description, body, persona_id, user_id
  `;
  const c = rows[0];
  if (!c) return new Response("Not found", { status: 404 });
  const [meta] = await sql()`
    SELECT u.handle, u.display_name, u.global_body, p.name AS persona_name, p.body AS persona_body
    FROM users u JOIN personas p ON p.user_id = u.id
    WHERE u.id = ${c.user_id} AND p.id = ${c.persona_id}
  `;
  const text = composeContext({
    handle: meta.handle,
    displayName: meta.display_name,
    globalBody: meta.global_body,
    personaName: meta.persona_name,
    personaBody: meta.persona_body,
    name: c.name,
    description: c.description,
    body: c.body,
  });
  return markdownResponse(text, { privateDoc: true });
}
