# ContextAnywhere — build plan (v3, replaces spec v2 scope)

## Product
- **Public home page:** a library of contexts.
  - Platform contexts: made by admins.
  - User gallery: crowd-made, moderated.
- **Signed-in user:**
  - One profile, holding the **global context**.
  - One or more **personas**, each holding a **persona context**.
  - Any number of **named contexts** per persona.
- **Served context:** global + persona + named, combined into one markdown document.
- **Secret read URL:** each named context gets one, `/c/{token}.md`, to paste into any chat. The token is the only credential. Rotate or revoke in one click.
- **Publishing:** "Submit to library" sends a one-time text snapshot of the named context (never global or persona) to a moderation queue.
  - An admin approves or rejects it.
  - Once approved, it becomes a platform-owned copy in the User gallery, credited to the author.
  - Later edits to the original don't affect the published copy.
- **Contributor profile:** approved items appear on the author's public profile, `/u/{handle}`, as a "Published contexts" section that works like a badge: count plus list, each with its add count. The same section shows in `/app`.
- **Using a library item:** "Add to persona" copies it in as a new named context.

## Out of scope (for now)
Writes from agents, MCP, OAuth, payments and plans, CLI, sharing with other users, versions and proposals.

## Stack
- Next.js (latest, App Router), JavaScript, Tailwind. Deployed on Vercel.
- Neon Postgres plus Drizzle ORM.
- Sign-in with an emailed 6-digit code (custom): codes stored hashed, expire in 10 minutes, attempt-limited; sessions stored in the database.
- Email via Gmail SMTP with nodemailer. Env vars: SMTP_USER, SMTP_PASS (Google App Password).
- Markdown rendering: react-markdown plus rehype-sanitize (no raw HTML).
- Tests: Vitest.

## Data model
- `users`: id, email, handle, display_name, global_body, is_admin, timestamps
- `login_tokens`, `sessions`
- `personas`: id, user_id, name, slug, body, sort, timestamps
- `contexts`: id, persona_id, name, slug, description, body, url_token_hash, token_created_at, revoked_at, last_fetched_at, timestamps
- `library_items`: id, source (platform | user), author_id, title, description, category, tags, body, status (pending | approved | rejected), source_context_id, reviewed_by, reviewed_at, reject_reason, add_count, timestamps

## Pages and routes
| Route | Purpose |
|---|---|
| `/` | Library: search, category filter, Platform / User gallery tabs |
| `/library/{id}` | Item page: rendered body, author credit, Add to persona, raw `.md` |
| `/u/{handle}` | Public profile: display name and published contexts (badge section) |
| `/signin` | Emailed code |
| `/app` | Profile (global context) and personas list |
| `/app/{persona}` | Persona context and its named contexts |
| `/app/{persona}/{context}` | Editor with preview, combined preview, copy URL, rotate, Submit to library |
| `/admin` | Moderation queue, platform item editor |
| `/c/{token}.md` | Combined markdown, served as `text/markdown`, `no-store`, `noindex`, `no-referrer` |

## Rules
- **Size:** 32k cap on the combined served text; size meter in the editor.
- **Secret scan:** API key prefixes, private keys, JWTs, card numbers. Warns on save, blocks on submit.
- **Rate limit:** on `/c/*`, per IP.
- **Tokens:** stored hashed; logs never include them.
- **Combined format:** a header line naming the persona and context, then sections Global / Persona / Context.

## Build order
1. Scaffold, schema and migrations, sign-in, profile and personas.
2. Named contexts, editor, combined preview, secret URL endpoint.
3. Library: public pages, search, Add to persona.
4. Submission, moderation queue, admin platform editor, seed platform contexts.
5. Tests, Vercel deploy.

## Open items
- Source for the platform library content (seed set size and who writes it).
