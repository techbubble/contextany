import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { publishedBy } from "@/lib/library";
import PublishedBadge from "@/components/PublishedBadge";

export async function generateMetadata({ params }) {
  const { handle } = await params;
  return { title: `@${handle}` };
}

export default async function ProfilePage({ params }) {
  const { handle } = await params;
  const rows = await sql()`SELECT id, handle, display_name, created_at FROM users WHERE handle = ${String(handle).toLowerCase()}`;
  const u = rows[0];
  if (!u) notFound();
  const items = await publishedBy(u.id);
  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h1 className="h3 mb-0">{u.display_name || `@${u.handle}`}</h1>
        {u.display_name && <div className="text-secondary">@{u.handle}</div>}
        <div className="small text-secondary mb-4">
          Member since {new Date(u.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </div>
        <PublishedBadge items={items} />
      </div>
    </div>
  );
}
