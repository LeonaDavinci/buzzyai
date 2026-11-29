"use client";

import { useState } from "react";
import styles from "./Footer.module.css";

// Email is stored as XOR'd character codes (key 42) so neither the static
// HTML nor a plain-string scan of the JS bundle contains a harvestable
// "name@domain" or even the literal "buzzyai" sequence. It is reassembled
// in the browser only after a real user clicks.
const KEY = 42;
const ENC = [
  72, 95, 80, 80, 83, 75, 67, 4, 92, 67, 78, 79, 69, 106, 77, 71, 75, 67,
  70, 4, 73, 69, 71,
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
        setEmail(ENC.map((code) => String.fromCharCode(code ^ KEY)).join(""))
      }
      aria-label="Show contact email"
    >
      Contact
    </button>
  );
}
