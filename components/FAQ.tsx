import { faqs } from "@/lib/data";
import styles from "./FAQ.module.css";
import RevealEmailInline from "./RevealEmailInline";

/* Support address in answers is a {{EMAIL}} placeholder, swapped for a
   click-to-reveal component at render time so it never sits in static HTML. */
function Answer({ text }: { text: string }) {
  const marker = "{{EMAIL}}";
  if (!text.includes(marker)) return <>{text}</>;
  const [before, after] = text.split(marker);
  return <>{before}<RevealEmailInline />{after}</>;
}

export default function FAQ() {
  return (
    <section className="section tight" id="faq">
      <div className="container">
        <span className="eyebrow">FAQ</span>
        <h2 className="section-title">Frequently asked questions</h2>
        <div className={styles.list}>
          {faqs.map((f, i) => (
            <details key={i} className={styles.item} open={i === 0}>
              <summary className={styles.q}>
                {f.q}
                <span className={styles.icon}>+</span>
              </summary>
              <p className={styles.a}><Answer text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
