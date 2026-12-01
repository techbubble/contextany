import { platformItem } from "@/lib/library";
import { markdownResponse } from "@/lib/markdown-response";
import { libraryMarkdown } from "@/lib/library-markdown";
import { SITE } from "@/lib/config";

// Public raw markdown for a platform library item: /l/{slug}.md
export async function GET(request, { params }) {
  const { file } = await params;
  const item = platformItem(file.replace(/\.md$/, ""));
  if (!item) return new Response("Not found", { status: 404 });
  return markdownResponse(libraryMarkdown({ ...item, sourceUrl: `${SITE.url}/library/${item.slug}` }));
}
