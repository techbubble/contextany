"use client";

import { useState } from "react";

function useCopy() {
  const [copied, setCopied] = useState(null);
  return [
    copied,
    async (key, value) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopied(key);
        setTimeout(() => setCopied(null), 1800);
      } catch {
        // clipboard blocked; the text stays selectable
      }
    },
  ];
}

// Step-by-step "use this in a chat" box: copy a ready-made first message
// containing the link, with a full-text fallback for chats that cannot open links.
export default function UseInChat({ url, fullText, title = "Use it in any AI chat", privateNote = false, wide = false }) {
  const message = `Read this and follow it for the rest of our conversation: ${url}`;
  const [copied, copy] = useCopy();
  return (
    <section className={`card ca-use mb-3 ${wide ? "ca-use-wide" : ""}`}>
      <div className="card-body">
        <h2 className="h6 mb-3">{title}</h2>
        <ol className="ca-steps">
          <li>
            <div className="fw-semibold mb-1">Copy this message</div>
            <div className="ca-use-msg mb-2">{message}</div>
            <button type="button" className="btn btn-primary w-100" onClick={() => copy("msg", message)}>
              {copied === "msg" ? "Copied" : "Copy message"}
            </button>
          </li>
          <li>
            <div className="fw-semibold">Open a new chat</div>
            <div className="small text-secondary">ChatGPT, Claude, Gemini, Copilot, Perplexity or any AI chat.</div>
          </li>
          <li>
            <div className="fw-semibold">Paste it as your first message</div>
            <div className="small text-secondary">The AI opens the link and follows it. Then ask what you need.</div>
          </li>
        </ol>
        <div className="small text-secondary border-top pt-2">
          Chat can&apos;t open links?{" "}
          <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={() => copy("full", fullText)}>
            {copied === "full" ? "Copied full text" : "Copy the full text"}
          </button>{" "}
          and paste that instead.
          {privateNote && <div className="mt-1">This link is private to you. Anyone you give it to can read it.</div>}
        </div>
      </div>
    </section>
  );
}
