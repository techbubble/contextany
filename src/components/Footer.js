import Link from "next/link";
import { SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-top mt-5 py-4">
      <div className="container d-flex flex-wrap gap-3 justify-content-between align-items-center small text-secondary">
        <span>&copy; {new Date().getFullYear()} {SITE.name}</span>
        <nav className="d-flex gap-3">
          <Link href="/" className="text-secondary">Library</Link>
          <Link href="/terms" className="text-secondary">Terms</Link>
          <Link href="/privacy" className="text-secondary">Privacy</Link>
          <a href={`mailto:${SITE.contactEmail}`} className="text-secondary">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
