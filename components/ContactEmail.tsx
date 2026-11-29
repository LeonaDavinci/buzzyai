"use client";

import { useState } from "react";
import styles from "./Footer.module.css";

// Email is stored as character codes so no crawler can scrape a plain
// "name@domain" string from the static HTML or the JS source. It is
// reassembled in the browser only after a real user click.
const EMAIL_CODES = [
  98, 117, 122, 122, 121, 97, 105, 46, 118, 105, 100, 101, 111, 64, 103, 109,
  97, 105, 108, 46, 99, 111, 109,
];

export default function ContactEmail() {
  const [email, setEmail] = useState<string | null>(null);

  if (email) {
    return (
      <a href={`mailto:${email}`} className={styles.revealedEmail}>
        {email}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={styles.linkButton}
      onClick={() =>
        setEmail(EMAIL_CODES.map((code) => String.fromCharCode(code)).join(""))
      }
      aria-label="Show contact email"
    >
      Contact
    </button>
  );
}
