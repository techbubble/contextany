// Shared layout for the Terms and Privacy pages.
export default function LegalPage({ title, updated, children }) {
  return (
    <div className="row justify-content-center">
      <article className="col-lg-8 ca-legal">
        <h1 className="h2 mb-1">{title}</h1>
        <p className="text-secondary small mb-4">Last updated {updated}</p>
        {children}
      </article>
    </div>
  );
}
