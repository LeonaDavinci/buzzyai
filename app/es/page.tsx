import type { Metadata } from "next";
import styles from "./es.module.css";

export const metadata: Metadata = {
  title: "Buzzy AI Creador de Vídeos con IA | Crea vídeos virales en segundos",
  description:
    "Buzzy AI creador de vídeos con IA: a partir de texto o imagen, con más de 30 modelos (MAGI-2, Seedance 2.5, Veo 3.1, Kling), crea vídeos virales en segundos. Guion, cámara e iluminación en un solo lienzo. Empieza en gen.buzzyai.video.",
  keywords: [
    "buzzy ai creador de vídeos con IA",
    "buzzy ai",
    "creador de vídeos con inteligencia artificial",
    "crear vídeo con IA",
    "texto a vídeo",
    "imagen a vídeo",
    "buzzy ai vídeo",
    "generador de vídeos virales",
  ],
  alternates: {
    canonical: "/es",
    languages: {
      es: "/es",
      "es-ES": "/es",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "Buzzy AI Creador de Vídeos con IA",
    description:
      "Crea vídeos virales con IA: más de 30 modelos, guion, cámara e iluminación en un solo lienzo.",
    type: "website",
    url: "https://buzzyai.video/es",
    siteName: "BuzzyAI.Video",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buzzy AI Creador de Vídeos con IA",
    description:
      "Crea vídeos virales a partir de texto o imagen con Buzzy AI Video.",
  },
};

const features = [
  {
    t: "De texto a vídeo",
    d: "Escribe una idea y crea un clip con movimiento, cámara y sonido.",
  },
  {
    t: "De imagen a vídeo",
    d: "Sube una imagen de referencia y dale vida con estilo, ritmo y movimiento.",
  },
  {
    t: "Vídeos musicales y rap",
    d: "Crea vídeos musicales listos para publicar y vídeos de rap a dos voces.",
  },
  {
    t: "Anuncios de producto",
    d: "Del guion al anuncio: muestra tu producto en escenas cinematográficas.",
  },
  {
    t: "Director Canvas",
    d: "Guion, storyboard, ángulo de cámara e iluminación en un solo lienzo.",
  },
  {
    t: "Más de 30 modelos",
    d: "MAGI-2, Seedance 2.5, Veo 3.1, Kling, Wan, MiniMax H3 y muchos más.",
  },
];

const magiFacts = [
  "Primero en la clasificación de imagen a vídeo de Artificial Analysis.",
  "Vídeo 1080p de 4 a 30 segundos con audio sincronizado.",
  "Hasta 20 materiales de referencia: imágenes, vídeos y audio.",
  "Tarifa pública de unos 0,5 CNY/segundo: alrededor de una décima parte de Seedance 2.5.",
];

const steps = [
  {
    t: "Escribe tu idea",
    d: "Describe la escena o sube una imagen. No necesitas experiencia en edición.",
  },
  {
    t: "Elige tu modelo",
    d: "Elige entre más de 30 modelos y ajusta cámara, luz y duración.",
  },
  {
    t: "Descarga y comparte",
    d: "Genera el clip y publícalo en tus canales en cuestión de minutos.",
  },
];

const faqs = [
  {
    q: "¿Qué es el creador de vídeos con IA de Buzzy AI?",
    a: "Es la forma de producir vídeos dentro de BuzzyAI.Video. Escribes una idea o subes una imagen y la plataforma crea un clip con más de 30 modelos de IA en un solo lienzo.",
  },
  {
    q: "¿Necesito saber editar vídeo?",
    a: "No. Director Canvas reúne guion, storyboard, cámara e iluminación en un solo lugar, para que cualquiera pueda dirigir un clip.",
  },
  {
    q: "¿Qué modelos puedo usar?",
    a: "Hay más de 30 modelos de vídeo e imagen, entre ellos MAGI-2, Seedance 2.5, Veo 3.1, Kling, Wan, MiniMax H3, Runway y Grok Imagine. La disponibilidad exacta depende del plan.",
  },
  {
    q: "¿Puedo crear un vídeo a partir de una imagen?",
    a: "Sí. Puedes usar una imagen como referencia de estilo y movimiento, o empezar solo con texto.",
  },
  {
    q: "¿Dónde empiezo?",
    a: "Ve a gen.buzzyai.video, crea una cuenta con correo o Google y abre el lienzo. Este sitio es informativo y de precios.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "es",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function EsHomePage() {
  return (
    <>
      <section className={`${styles.hero} film-grain`}>
        <div className={styles.glow} />
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow">Buzzy AI · Creador de Vídeos con IA</span>
          <h1 className={styles.title}>
            Crea vídeos virales con <span className="gold">Buzzy AI</span>
          </h1>
          <p className={styles.sub}>
            El creador de vídeos con IA de Buzzy AI lo reúne todo en un solo
            lugar: escribe una idea, elige entre más de 30 modelos de IA y
            genera un clip con cámara, luz y sonido. Sin líneas de tiempo ni
            complicaciones.
          </p>
          <a href="https://gen.buzzyai.video" className="btn btn-primary">
            Empieza a crear
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Qué puedes hacer</span>
          <h2 className="section-title">
            Todo lo que necesitas para <span className="gold">crear vídeos</span>
          </h2>
          <p className="section-sub">
            Del texto al clip, de la imagen al movimiento: una sola plataforma
            para cada tipo de vídeo.
          </p>
          <div className={styles.grid}>
            {features.map((f) => (
              <div key={f.t} className={styles.card}>
                <span className={styles.dot} />
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-elev)" }}>
        <div className="container">
          <span className="eyebrow">Modelo destacado</span>
          <h2 className="section-title">
            MAGI-2: <span className="gold">calidad superior</span> a mucho menor coste
          </h2>
          <p className="section-sub">
            Uno de los modelos disponibles en el creador de vídeos con IA de
            Buzzy AI; ideal cuando necesitas hacer muchas pruebas.
          </p>
          <ul className={styles.factList}>
            {magiFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Cómo funciona</span>
          <h2 className="section-title">
            De la idea al vídeo en <span className="gold">tres pasos</span>
          </h2>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={s.t} className={styles.step}>
                <span className={styles.stepNum}>0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="section-title">
            Todo sobre el <span className="gold">creador de vídeos Buzzy AI</span>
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
            <a href="/pricing">Ver precios</a>
            <a href="/director">Director Canvas</a>
            <a href="/faq">Más preguntas</a>
            <a href="/crear-video">Crear vídeo</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.cta}>
            <h2>
              Empieza hoy a <span className="gold">crear vídeos</span>
            </h2>
            <p>Abre el lienzo en gen.buzzyai.video y crea tu primer clip.</p>
            <a href="https://gen.buzzyai.video" className="btn btn-primary">
              Ir al estudio
            </a>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
