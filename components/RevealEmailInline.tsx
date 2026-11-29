"use client";

import { useState } from "react";

/* Anti-scraper inline email for FAQ answers. The address is stored as XOR'd
   char codes (key 42) so it never appears in static HTML or as a plain string
   in the JS bundle. Surrounding FAQ copy stays fully indexable; only the
   address itself is revealed after a real user click. Same encoding as the
   footer ContactEmail component. */
const KEY = 42;
const ENC = [
  72, 95, 80, 80, 83, 75, 67, 4, 92, 67, 78, 79, 69, 106, 77, 71,
  75, 67, 70, 4, 73, 69, 71,
];

const linkStyle: React.CSSProperties = {
  background: "none",
  border: 0,
  padding: 0,
  margin: 0,
  font: "inherit",
  color: "inherit",
  textDecoration: "underline",
  cursor: "pointer",
};

export default function RevealEmailInline({ label = "our support email" }: { label?: string }) {
  const [addr, setAddr] = useState<string | null>(null);
  if (addr) {
    return <a href={`mailto:${addr}`}>{addr}</a>;
  }
  return (
    <button
      type="button"
      style={linkStyle}
      title="Click to reveal the support email"
      onClick={() => setAddr(ENC.map((c) => String.fromCharCode(c ^ KEY)).join(""))}
    >
      {label}
    </button>
  );
}
