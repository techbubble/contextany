import Link from "next/link";

// "Published contexts" section shown on public profiles and the dashboard.
export default function PublishedBadge({ items, own = false }) {
  const total = items.reduce((n, i) => n + i.adds, 0);
  return (
    <section className="card ca-badge-card mb-4">
      <div className="card-body">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div className="display-6 fw-bold text-warning lh-1">{items.length}</div>
          <div>
            <div className="fw-semibold">Published context{items.length === 1 ? "" : "s"}</div>
            <div className="small text-secondary">
              In the public library{total > 0 ? `, added ${total} time${total === 1 ? "" : "s"}` : ""}
            </div>
          </div>
        </div>
        {items.length === 0 ? (
          <p className="small text-secondary mb-0">
            {own ? "Submit a named context to the library and it shows up here once approved." : "Nothing published yet."}
          </p>
        ) : (
          <ul className="list-unstyled mb-0">
            {items.map((i) => (
              <li key={i.id} className="d-flex justify-content-between gap-2 py-1 border-top">
                <span>
                  <Link href={`/gallery/${i.id}`} className="fw-semibold text-decoration-none">{i.title}</Link>
                  <span className="badge text-bg-light ms-2">{i.category}</span>
                </span>
                <span className="small text-secondary text-nowrap">{i.adds} add{i.adds === 1 ? "" : "s"}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
