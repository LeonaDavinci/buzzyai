import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./now.module.css";

export const metadata: Metadata = {
  title: "Buzzy Now AI Video Maker - Create Viral AI Videos Free",
  description:
    "Buzzy now AI video maker: turn text or images into viral videos with 30+ models (MAGI-2, Seedance 2.5, Veo 3.1, Kling). Storyboard, camera and lighting in one canvas. Start at gen.buzzyai.video.",
  keywords: [
    "buzzy now ai",
    "buzzy now ai video",
    "buzzy now ai video maker",
    "buzzy ai video generator",
    "AI viral video maker",
    "text to video AI",
    "image to video AI",
    "AI video creator online",
    "buzzy ai video editor",
  ],
  alternates: {
    canonical: "/now",
    languages: {
      en: "/now",
      "x-default": "/now",
    },
  },
  openGraph: {
    title: "Buzzy Now AI Video Maker - Create Viral AI Videos",
    description:
      "Turn text or images into viral AI videos with 30+ models, storyboard, camera and lighting in one canvas.",
    type: "website",
    url: "https://buzzyai.video/now",
    siteName: "BuzzyAI.Video",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buzzy Now AI Video Maker",
    description: "Create viral AI videos from text or images with Buzzy AI.",
  },
};

const features = [
  {
    t: "Text to video",
    d: "Write one idea and get a clip with motion, camera and sound.",
  },
  {
    t: "Image to video",
    d: "Upload a reference image and bring it to life with style, rhythm and motion.",
  },
  {
    t: "Music & rap videos",
    d: "Make release-ready music videos and two-person rap clips.",
  },
  {
    t: "Product ads",
    d: "From script to ad: show your product in cinematic scenes.",
  },
  {
    t: "Director Canvas",
    d: "Storyboard, camera angle and lighting controls in a single canvas.",
  },
  {
    t: "30+ AI models",
    d: "MAGI-2, Seedance 2.5, Veo 3.1, Kling, Wan, MiniMax H3 and more.",
  },
];

const magiFacts = [
  "Ranked first on Artificial Analysis image-to-video leaderboard.",
  "4–30 second 1080p video with synchronised audio.",
  "Up to 20 reference assets: images, videos and audio.",
  "Published rate of about 0.5 CNY/second — roughly a tenth of Seedance 2.5.",
];

const steps = [
  {
    t: "Write your idea",
    d: "Describe the scene or upload an image. No editing experience needed.",
  },
  {
    t: "Pick a model",
    d: "Choose from 30+ models and set camera, lighting and duration.",
  },
  {
    t: "Download & share",
    d: "Generate the clip and publish it to your channels in minutes.",
  },
];

const faqs = [
  {
    q: "What is Buzzy Now AI?",
    a: "Buzzy Now AI is the video creation experience inside BuzzyAI.Video. You write an idea or upload an image, and the platform builds a clip with 30+ AI models in one canvas — storyboard, camera and lighting included.",
  },
  {
    q: "Do I need filmmaking experience?",
    a: "No. The Director Canvas brings storyboard, camera and lighting controls together so anyone can direct a clip.",
  },
  {
    q: "Which models are available?",
    a: "There are 30+ video and image models, including MAGI-2, Seedance 2.5, Veo 3.1, Kling, Wan, MiniMax H3, Runway and Grok Imagine. Exact availability depends on your plan.",
  },
  {
    q: "Can I make a video from an image?",
    a: "Yes. Use an image as a style and motion reference, or start from text alone.",
  },
  {
    q: "Where do I start creating?",
    a: "Go to gen.buzzyai.video, sign up with email or Google and open the canvas. This site is for information and pricing.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function NowPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`${styles.hero} film-grain`}>
          <div className={styles.glow} />
          <div className={`container ${styles.heroInner}`}>
            <span className="eyebrow">Buzzy Now AI · Viral Video Maker</span>
            <h1 className={styles.title}>
              Make viral AI videos with <span className="gold">Buzzy AI</span>
            </h1>
            <p className={styles.sub}>
              Buzzy Now AI brings everything into one place: write an idea, pick
              from 30+ AI models and generate a clip with camera, lighting and
              sound. No timeline, no complexity.
            </p>
            <a href="https://gen.buzzyai.video" className="btn btn-primary">
              Start creating
            </a>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">What you can make</span>
            <h2 className="section-title">
              Everything you need to <span className="gold">make videos</span>
            </h2>
            <p className="section-sub">
              From text to clip, from image to motion — one platform for every
              kind of video.
            </p>
            <div className={styles.list}>
              {features.map((f) => (
                <article key={f.t} className={styles.card}>
                  <h3>{f.t}</h3>
                  <p className={styles.intro}>{f.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--bg-elev)" }}>
          <div className="container">
            <span className="eyebrow">Featured model</span>
            <h2 className="section-title">
              MAGI-2: <span className="gold">top-tier quality</span> at a fraction of the cost
            </h2>
            <p className="section-sub">
              One of the models available in Buzzy Now AI — ideal when you need
              to run many experiments.
            </p>
            <div className={styles.faq}>
              {magiFacts.map((fact) => (
                <div key={fact} className={styles.faqItem}>
                  <p className={styles.intro}>{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">How it works</span>
            <h2 className="section-title">
              From idea to video in <span className="gold">three steps</span>
            </h2>
            <div className={styles.list}>
              {steps.map((s, i) => (
                <article key={s.t} className={styles.card}>
                  <span className={styles.tag}>0{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p className={styles.intro}>{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--bg-elev)" }}>
          <div className="container">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">
              About <span className="gold">Buzzy Now AI</span>
            </h2>
            <div className={styles.faq}>
              {faqs.map((f) => (
                <div key={f.q} className={styles.faqItem}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
            <div className={styles.links}>
              <a href="/pricing">See pricing</a>
              <a href="/tutorials">Video tutorials</a>
              <a href="/director">Director Canvas</a>
              <a href="/faq">General FAQ</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className={styles.cta}>
              <h2>
                Start making videos <span className="gold">today</span>
              </h2>
              <p>Open the canvas at gen.buzzyai.video and create your first clip.</p>
              <a href="https://gen.buzzyai.video" className="btn btn-primary">
                Go to the studio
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
