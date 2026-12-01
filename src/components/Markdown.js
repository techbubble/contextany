import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import rehypePlaceholders from "@/lib/rehype-placeholders";

// Raw HTML is dropped and the output sanitized; nothing user-written executes.
// Bracketed placeholders are rendered faintly (they are ignored by the AI).
export default function Markdown({ children }) {
  return (
    <div className="ca-markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize, rehypePlaceholders]} skipHtml>
        {children || ""}
      </ReactMarkdown>
    </div>
  );
}
