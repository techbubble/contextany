import { galleryItem } from "@/lib/library";
import { markdownResponse } from "@/lib/markdown-response";
import { libraryMarkdown } from "@/lib/library-markdown";
import { SITE } from "@/lib/config";

export const dynamic = "force-dynamic";

// Public raw markdown for an approved user gallery item: /g/{id}.md
export async function GET(request, { params }) {
  const { file } = await params;
  const item = await galleryItem(file.replace(/\.md$/, ""));
  if (!item) return new Response("Not found", { status: 404 });
  return markdownResponse(libraryMarkdown({ ...item, sourceUrl: `${SITE.url}/gallery/${item.id}`, by: item.handle }));
}
