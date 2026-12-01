import { SITE } from "@/lib/config";

export default function HomePage() {
  return (
    <div className="text-center py-5">
      <h1 className="h3 fw-bold">{SITE.name}</h1>
      <p className="text-secondary">{SITE.tagline}</p>
    </div>
  );
}
