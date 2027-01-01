# contextany-web

Next.js 16 app for ContextAny (contextany.com). See docs/PLAN.md.

ContextAny is the companion app to [Context](https://kalyani.com/terrAIn/1), issue 1 of [terrAIn](https://kalyani.com/terrAIn), a weekly essay on one AI topic by Nik Kalyani.

## Setup
1. `.env` with Neon `DATABASE_URL`; `.env.local` with `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `AUTH_SECRET`, `ADMIN_EMAILS` (comma-separated).
2. `npm install && npm run db:init`
3. `npm run dev`

Without `SMTP_HOST`, sign-in codes are logged to the server console.

## Platform library
Markdown files in `content/library/<category>/<slug>.md` with `title`, `description`, `category`, `tags` frontmatter. `npm run library` validates and compiles them; dev and build run it automatically.

## Vercel
Root Directory: leave empty (the app is the repo root). Set the same env vars in the project, and set `NEXT_PUBLIC_BASE_URL` to the production URL.

## License
MIT. Copyright (c) 2027 Nik Kalyani. See [LICENSE](LICENSE).
