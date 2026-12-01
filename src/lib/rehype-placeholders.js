// Wraps [bracketed placeholders] in <span class="ca-ph"> so they can be shown
// faintly. Runs after sanitizing; skips code.
const RE = /\[[^\[\]\n]{1,200}\]/g;

function split(node) {
  const out = [];
  let last = 0;
  for (const m of node.value.matchAll(RE)) {
    if (m.index > last) out.push({ type: "text", value: node.value.slice(last, m.index) });
    out.push({ type: "element", tagName: "span", properties: { className: ["ca-ph"] }, children: [{ type: "text", value: m[0] }] });
    last = m.index + m[0].length;
  }
  if (!out.length) return [node];
  if (last < node.value.length) out.push({ type: "text", value: node.value.slice(last) });
  return out;
}

function walk(node) {
  if (!node.children || node.tagName === "code" || node.tagName === "pre") return;
  node.children = node.children.flatMap((ch) => (ch.type === "text" ? split(ch) : (walk(ch), [ch])));
}

export default function rehypePlaceholders() {
  return (tree) => walk(tree);
}
