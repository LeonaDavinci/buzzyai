import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DirectorCanvasApp from "@/components/DirectorCanvasApp";
import { CANVAS_URL } from "@/lib/data";
import styles from "./director.module.css";

export const metadata: Metadata = {
  title:
    "Director Canvas - BuzzyAI.Video | Direct animation & generate video",
  description:
    "The BuzzyAI.Video Director Canvas is a browser-based Web UI to direct animation: write a script, build a storyboard, control camera and lighting, and generate 4K video with any leading model.",
  keywords: [
    "buzzyai.video director canvas",
    "director canvas",
    "AI storyboard",
    "camera control AI video",
    "generate AI video",
  ],
  alternates: { canonical: "https://buzzyai.video/director" },
  openGraph: {
    title: "Director Canvas - BuzzyAI.Video",
    description:
      "Write a script, build a storyboard, drag the camera and set the light — then generate 4K video with 30+ models in one canvas.",
    type: "website",
    url: "https://buzzyai.video/director",
  },
};

const steps = [
  {
    n: "01",
    t: "Write the beat",
    d: "One sentence is enough: subject, action, lens. The canvas splits it into a shot list you can reorder before anything renders.",
  },
  {
    n: "02",
    t: "Block the shot",
    d: "Drag the cube to set angle, tilt and zoom, then shape key light, colour temperature and rim light in real time.",
  },
  {
    n: "03",
    t: "Generate & export",
    d: "Pick any of 30+ models, render, and download 4K. Every take stays in the project so you can compare grades side by side.",
  },
];

const features = [
  {
    t: "Script to storyboard",
    d: "Describe the scene and get a consistent shot list in seconds.",
  },
  {
    t: "Drag-to-direct camera",
    d: "Rotate the cube to set angle, tilt and motion for each shot.",
  },
  {
    t: "Real-time lighting",
    d: "Shape key light, color temperature and rim light live.",
  },
  {
    t: "Any model, 4K out",
    d: "Render with MiniMax, Kling, Veo and more, then export 4K.",
  },
  {
    t: "Shot-to-shot consistency",
    d: "Character, wardrobe and set notes stay locked across the sequence.",
  },
  {
    t: "One workspace",
    d: "Projects, credits and history live next to the canvas — no hand-offs.",
  },
];

const faqs = [
  {
    q: "Do I need to install anything to use the Director Canvas?",
    a: "No. The canvas runs in the browser. Open it at gen.buzzyai.video/canvas, sign in with email or Google, and start directing — there is no desktop app, plugin or render farm to set up.",
  },
  {
    q: "Which models can I direct with?",
    a: "The canvas is model-agnostic. You can pick from 30+ video and image models — including Veo 3.1, Kling 2.5 and 4.0, Wan 3.0, Seedance 2.0, MiniMax H3 and MAGI-2 — and switch model per shot without leaving the storyboard.",
  },
  {
    q: "How do you keep characters consistent between shots?",
    a: "Each shot inherits the character sheet and the exact prompt block from the storyboard, so face, wardrobe and location stay the same while the camera and lighting change.",
  },
  {
    q: "What does it cost to use the canvas?",
    a: "The canvas itself is free to open and storyboard in. Rendering uses credits from a paid plan, starting at $10/month billed annually with 1,500 credits — see the pricing page for the full breakdown.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function DirectorPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`${styles.hero} film-grain`}>
          <div className={styles.glow} />
          <div className={`container ${styles.heroInner}`}>
            <span className="eyebrow">Product · Director Canvas</span>
            <h1 className={styles.title}>
              Direct your <span className="gold">animation</span>.
              <br />
              Generate video.
            </h1>
            <p className={styles.sub}>
              The BuzzyAI.Video Director Canvas is a browser-based Web UI that
              turns a sentence into a directed, lit, camera-aware clip. No
              timeline, no render farm, just you and the canvas.
            </p>
            <div className={styles.heroActions}>
              <a href={CANVAS_URL} className="btn btn-primary">
                Jump into the canvas
              </a>
              <a href="#how" className="btn btn-ghost">
                See how it works
              </a>
            </div>
            <img
              src="/director-canvas.gif"
              alt="BuzzyAI.Video Director Canvas demo"
              className={styles.heroGif}
            />
          </div>
        </section>

        <section className="section" id="preview">
          <div className="container">
            <span className="eyebrow">Interactive preview</span>
            <h2 className="section-title">
              The <span className="gold">Director Canvas</span>
            </h2>
            <p className="section-sub">
              Try the controls here — write a beat, drag the camera, move the
              key light. Rendering happens in your workspace.
            </p>
            <div className={styles.appWrap}>
              <DirectorCanvasApp />
            </div>
            <p className={styles.previewNote}>
              Preview only — the full canvas, with all models, projects and
              exports, opens at{" "}
              <a href={CANVAS_URL}>gen.buzzyai.video/canvas</a>.
            </p>
          </div>
        </section>

        <section className="section" id="how" style={{ background: "var(--bg-elev)" }}>
          <div className="container">
            <span className="eyebrow">How it works</span>
            <h2 className="section-title">
              Three moves from <span className="gold">idea</span> to cut
            </h2>
            <div className={styles.steps}>
              {steps.map((s) => (
                <div key={s.n} className={styles.step}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">What is inside</span>
            <h2 className="section-title">
              Everything you need to <span className="gold">direct</span>
            </h2>
            <div className={styles.featGrid}>
              {features.map((f) => (
                <div key={f.t} className={styles.feat}>
                  <span className={styles.featDot} />
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--bg-elev)" }}>
          <div className="container">
            <span className="eyebrow">Questions</span>
            <h2 className="section-title">
              Good to <span className="gold">know</span>
            </h2>
            <div className={styles.faqList}>
              {faqs.map((f) => (
                <div key={f.q} className={styles.faqItem}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className={`${styles.cta} film-grain`}>
              <div className={styles.glow} />
              <h2>
                Ready to roll <span className="gold">camera?</span>
              </h2>
              <p>Open the canvas and direct your first animated clip free.</p>
              <a href={CANVAS_URL} className="btn btn-primary">
                Open Director Canvas
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
