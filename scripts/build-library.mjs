// Compiles content/library/<category>/<slug>.md into src/data/library.json,
// the platform library bundled with the app. Runs before dev and build.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const root = new URL("..", import.meta.url).pathname;
const dir = join(root, "content", "library");
const out = join(root, "src", "data", "library.json");

const items = [];
const seen = new Set();
const errors = [];
if (existsSync(dir)) {
  for (const cat of readdirSync(dir, { withFileTypes: true })) {
    if (!cat.isDirectory()) continue;
    for (const f of readdirSync(join(dir, cat.name))) {
      if (!f.endsWith(".md")) continue;
      const slug = f.slice(0, -3);
      const { data, content } = matter(readFileSync(join(dir, cat.name, f), "utf8"));
      const where = `${cat.name}/${f}`;
      if (!data.title || !data.description || !data.category) errors.push(`${where}: missing title, description or category`);
      if (seen.has(slug)) errors.push(`${where}: duplicate slug "${slug}"`);
      seen.add(slug);
      items.push({
        slug,
        title: String(data.title || slug),
        description: String(data.description || ""),
        category: String(data.category || ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        body: content.trim(),
      });
    }
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
// Templates (not listed in the library), e.g. the starting About me text.
const templates = {};
const tdir = join(root, "content", "templates");
if (existsSync(tdir)) {
  for (const f of readdirSync(tdir)) {
    if (f.endsWith(".md")) templates[f.slice(0, -3)] = matter(readFileSync(join(tdir, f), "utf8")).content.trim();
  }
}

items.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
mkdirSync(join(root, "src", "data"), { recursive: true });
writeFileSync(out, JSON.stringify(items));
writeFileSync(join(root, "src", "data", "templates.json"), JSON.stringify(templates));
console.log(`Platform library: ${items.length} contexts.`);
