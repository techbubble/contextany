import Markdown from "./Markdown";

// Branded frame for any rendered context.
export default function ContextDoc({ children, label = "Context", meta, scroll = false }) {
  return (
    <div className="ca-doc">
      <div className="ca-doc-head">
        <span className="ca-chev" aria-hidden="true" />
        <span>{label}</span>
        {meta && <span className="ca-doc-meta">{meta}</span>}
      </div>
      <div className={`ca-doc-body ${scroll ? "ca-scroll" : ""}`}>
        <Markdown>{children}</Markdown>
      </div>
    </div>
  );
}
