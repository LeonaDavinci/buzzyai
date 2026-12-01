import styles from "./NewsBanner.module.css";

export default function NewsBanner() {
  return (
    <section className={styles.banner} aria-label="Latest news">
      <div className={`container ${styles.inner}`}>
        <span className={styles.badge}>NEW</span>
        <span className={styles.text}>
          <strong>Video-to-Video</strong> skill is live — transform your own
          footage with AI.
        </span>
        <a
          href="https://gen.buzzyai.video/skills/video-to-video"
          className={styles.link}
        >
          Try it now
        </a>
      </div>
    </section>
  );
}
