import { BIENNIAL_PROMO, plans, usd } from "@/lib/data";
import styles from "./PromoStrip.module.css";

export default function PromoStrip() {
  const starter = plans.find((p) => p.name === "Starter");
  const creator = plans.find((p) => p.name === "Creator");

  if (!starter || !creator) return null;

  return (
    <section className={styles.strip} aria-label="Current promotions">
      <div className={`container ${styles.inner}`}>
        <div className={styles.card}>
          <span className={styles.tag}>ANNUAL DEAL</span>
          <div className={styles.copy}>
            <strong>{starter.annualPerk}</strong>
            <p>
              Seedance 2.0, MAGI-2, Runway and every other model — with 1080p
              video. Annual billing only.
            </p>
          </div>
          <a href="/pricing#plans" className={styles.link}>
            See plans →
          </a>
        </div>

        <div className={styles.card}>
          <span className={styles.tag}>THIS WEEK</span>
          <div className={styles.copy}>
            <strong>{creator.promo}</strong>
            <p>{creator.promoDetail}</p>
          </div>
          <a href="/pricing#plans" className={styles.link}>
            Claim it →
          </a>
        </div>

        <div className={styles.card}>
          <span className={styles.tag}>2-YEAR DEAL</span>
          <div className={styles.copy}>
            <strong>{BIENNIAL_PROMO.title}</strong>
            <p>
              {BIENNIAL_PROMO.totalMonths} months of access for 2 × the annual
              price · Starter {usd(plans[0].priceYearly * 24)}, Creator{" "}
              {usd(plans[1].priceYearly * 24)}. 20% lower effective rate.
            </p>
          </div>
          <a href="/pricing?billing=biennial#plans" className={styles.link}>
            See 2-year →
          </a>
        </div>
      </div>
    </section>
  );
}
