import { SITE, CATEGORIES, DEFAULT_CATEGORY } from "@/lib/config";
import { currentUser } from "@/lib/auth";
import { platformItems, galleryItems, addCounts, likeCounts, likedBy } from "@/lib/library";
import LibraryBrowser from "@/components/LibraryBrowser";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await currentUser().catch(() => null);
  const [gallery, counts, likes, mine] = await Promise.all([
    galleryItems(),
    addCounts(),
    likeCounts(),
    likedBy(user?.id).catch(() => new Set()),
  ]);
  const stats = (key) => ({ key, adds: counts[key] || 0, likes: likes[key] || 0, liked: mine.has(key) });
  const platform = platformItems().map((i) => ({
    href: `/library/${i.slug}`,
    title: i.title,
    description: i.description,
    category: i.category,
    tags: i.tags,
    ...stats(`p:${i.slug}`),
  }));
  const userItems = gallery.map((i) => ({
    href: `/gallery/${i.id}`,
    title: i.title,
    description: i.description,
    category: i.category,
    handle: i.handle,
    ...stats(`g:${i.id}`),
  }));
  return (
    <>
      <div className="ca-hero text-center mb-4">
        <h1 className="h2 fw-bold mb-1">{SITE.tagline}</h1>
        <p className="mb-0">Ready-made instructions that make any AI chat work the way you want.</p>
        <div className="ca-howto">
          <div>
            <span className="ca-num">1</span>
            <div><strong>Pick a context</strong><span className="sub">Browse below and open one that fits your task.</span></div>
          </div>
          <div>
            <span className="ca-num">2</span>
            <div><strong>Click &quot;Copy message&quot;</strong><span className="sub">It copies a short message with the link.</span></div>
          </div>
          <div>
            <span className="ca-num">3</span>
            <div><strong>Paste it into your AI chat</strong><span className="sub">As the first message in ChatGPT, Claude, Gemini or any AI chat.</span></div>
          </div>
        </div>
      </div>
      <LibraryBrowser platform={platform} gallery={userItems} categories={CATEGORIES} defaultCategory={DEFAULT_CATEGORY} />
    </>
  );
}
