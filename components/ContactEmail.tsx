"use client";

import { useState } from "react";

/* Anti-scraper contact address: the email is stored as XOR'd char codes, so
   it never appears in the static HTML (server-rendered) or as a plain string
   in the JS bundle — regex/keyword scrapers find nothing to harvest. The
   address is assembled only in the browser when a real user clicks Contact;
   the mailto: href is likewise built at click time. */
const KEY = 42;
const ENC = [72, 95, 80, 80, 83, 75, 67, 4, 70, 70, 73, 106, 77, 71, 75, 67, 70, 4, 73, 69, 71];

const revealEmail = () => ENC.map((c) => String.fromCharCode(c ^ KEY)).join("");

export default function ContactEmail() {
  const [addr, setAddr] = useState<string | null>(null);

  if (!addr) {
    return (
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          setAddr(revealEmail());
        }}
      >
        Contact
      </a>
    );
  }

  return (
    <a href={`mailto:${addr}`} title="Click to open your mail client">
      {addr}
    </a>
  );
}
