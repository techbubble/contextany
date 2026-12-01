import Link from "next/link";
import { notFound } from "next/navigation";
import { galleryItem, addCounts } from "@/lib/library";
import LibraryItem from "@/components/LibraryItem";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const item = await galleryItem(id).catch(() => null);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function GalleryItemPage({ params }) {
  const { id } = await params;
  const item = await galleryItem(id);
  if (!item) notFound();
  const counts = await addCounts();
  return (
    <LibraryItem
      itemKey={`g:${item.id}`}
      title={item.title}
      description={item.description}
      category={item.category}
      body={item.body}
      rawPath={`/g/${item.id}.md`}
      adds={counts[`g:${item.id}`] || 0}
      pagePath={`/gallery/${item.id}`}
      backHref="/"
      author={
        <span>
          {item.handle ? (
            <>By <Link href={`/u/${item.handle}`}>{item.display_name || `@${item.handle}`}</Link></>
          ) : (
            "By a former member"
          )}
        </span>
      }
    />
  );
}
