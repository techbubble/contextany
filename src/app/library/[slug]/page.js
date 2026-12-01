import { notFound } from "next/navigation";
import { platformItem, addCounts } from "@/lib/library";
import LibraryItem from "@/components/LibraryItem";
import { SITE } from "@/lib/config";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = platformItem(slug);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function PlatformItemPage({ params }) {
  const { slug } = await params;
  const item = platformItem(slug);
  if (!item) notFound();
  const counts = await addCounts();
  return (
    <LibraryItem
      itemKey={`p:${item.slug}`}
      title={item.title}
      description={item.description}
      category={item.category}
      body={item.body}
      rawPath={`/l/${item.slug}.md`}
      adds={counts[`p:${item.slug}`] || 0}
      pagePath={`/library/${item.slug}`}
      backHref="/"
      author={<span>By {SITE.name}</span>}
    />
  );
}
