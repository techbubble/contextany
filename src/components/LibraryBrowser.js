"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import LikeButton from "./LikeButton";
import { CopyIcon } from "./Icons";

export default function LibraryBrowser({ platform, gallery, categories, defaultCategory }) {
  const [tab, setTab] = useState("platform");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(defaultCategory || null);

  const items = tab === "platform" ? platform : gallery;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...items].sort(
      (a, b) => b.adds - a.adds || b.likes - a.likes || a.title.localeCompare(b.title)
    ).filter((t) => {
      if (selected && t.category !== selected) return false;
      if (!q) return true;
      return [t.title, t.category, t.description, (t.tags || []).join(" "), t.handle || ""].some((s) =>
        s.toLowerCase().includes(q)
      );
    });
  }, [items, query, selected]);

  return (
    <>
      <ul className="nav nav-pills justify-content-center mb-3">
        {[
          ["platform", `Platform (${platform.length})`],
          ["gallery", `User gallery (${gallery.length})`],
        ].map(([key, label]) => (
          <li key={key} className="nav-item">
            <button type="button" className={`nav-link ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>
              {label}
            </button>
          </li>
        ))}
      </ul>
      <div className="row justify-content-center mb-3">
        <div className="col-md-6">
          <input
            type="search"
            className="form-control"
            placeholder="Search contexts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search contexts"
          />
        </div>
      </div>
      <div className="row justify-content-center mb-4">
        <div className="col-md-6">
          <div className="d-flex flex-wrap gap-2 justify-content-center">
            <button
              type="button"
              className="ca-pill"
              aria-pressed={selected === null}
              onClick={() => setSelected(null)}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="ca-pill"
                aria-pressed={selected === cat}
                onClick={() => setSelected((prev) => (prev === cat ? null : cat))}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-secondary">
          {tab === "gallery" && gallery.length === 0
            ? "No community contexts yet. Submit one of yours from its editor page."
            : "No contexts match."}
        </p>
      ) : (
        <div className="row g-4">
          {filtered.map((t) => (
            <div key={t.href} className="col-sm-6 col-md-4 col-lg-3">
              <div className="ca-card">
                <div className="ca-card-cap">
                  <span className="ca-chev" aria-hidden="true" />
                  {t.category}
                  <span className="ca-card-src">{t.handle ? `@${t.handle}` : "CA"}</span>
                </div>
                <div className="ca-card-body">
                  <Link href={t.href} className="ca-card-title text-decoration-none stretched-link">{t.title}</Link>
                  <span className="ca-card-desc">{t.description}</span>
                  <div className="ca-card-foot">
                    <span className="me-auto" />
                    <span title="Times copied"><CopyIcon /> {t.adds}</span>
                    <LikeButton itemKey={t.key} count={t.likes} liked={t.liked} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
