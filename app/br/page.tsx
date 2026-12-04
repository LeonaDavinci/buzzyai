import type { Metadata } from "next";
import styles from "./br.module.css";

export const metadata: Metadata = {
  title: "Buzzy AI Criador de Vídeos com IA | Crie vídeos virais em segundos",
  description:
    "Buzzy AI criador de vídeos com IA: a partir de texto ou imagem, com mais de 30 modelos (MAGI-2, Seedance 2.5, Veo 3.1, Kling), crie vídeos virais em segundos. Roteiro, câmera e iluminação em uma única tela. Comece em gen.buzzyai.video.",
  keywords: [
    "buzzy ai criador de vídeos com IA",
    "buzzy ai",
    "criador de vídeos com inteligência artificial",
    "criar vídeo com IA",
    "texto para vídeo",
    "imagem para vídeo",
    "buzzy ai vídeo",
    "gerador de vídeos virais",
  ],
  alternates: {
    canonical: "/br",
    languages: {
      pt: "/br",
      "pt-BR": "/br",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "Buzzy AI Criador de Vídeos com IA",
    description:
      "Crie vídeos virais com IA: mais de 30 modelos, roteiro, câmera e iluminação em uma única tela.",
    type: "website",
    url: "https://buzzyai.video/br",
    siteName: "BuzzyAI.Video",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buzzy AI Criador de Vídeos com IA",
    description:
      "Crie vídeos virais a partir de texto ou imagem com o Buzzy AI Video.",
  },
};

const features = [
  {
    t: "De texto para vídeo",
    d: "Escreva uma ideia e crie um clipe com movimento, câmera e som.",
  },
  {
    t: "De imagem para vídeo",
    d: "Envie uma imagem de referência e dê vida a ela com estilo, ritmo e movimento.",
  },
  {
    t: "Vídeos musicais e rap",
    d: "Crie videoclipes prontos para publicar e vídeos de rap para duas pessoas.",
  },
  {
    t: "Anúncios de produto",
    d: "Do roteiro ao anúncio: mostre seu produto em cenas cinematográficas.",
  },
  {
    t: "Director Canvas",
    d: "Roteiro, storyboard, ângulo de câmera e iluminação em uma única tela.",
  },
  {
    t: "Mais de 30 modelos",
    d: "MAGI-2, Seedance 2.5, Veo 3.1, Kling, Wan, MiniMax H3 e muito mais.",
  },
];

const magiFacts = [
  "Primeiro lugar no ranking de imagem para vídeo da Artificial Analysis.",
  "Vídeo 1080p de 4 a 30 segundos com áudio sincronizado.",
  "Até 20 materiais de referência: imagens, vídeos e áudio.",
  "Tarifa pública de cerca de 0,5 CNY/segundo: aproximadamente um décimo do Seedance 2.5.",
];

const steps = [
  {
    t: "Escreva sua ideia",
    d: "Descreva a cena ou envie uma imagem. Não precisa ter experiência com edição.",
  },
  {
    t: "Escolha seu modelo",
    d: "Escolha entre mais de 30 modelos e ajuste câmera, luz e duração.",
  },
  {
    t: "Baixe e compartilhe",
    d: "Gere o clipe e publique nos seus canais em poucos minutos.",
  },
];

const faqs = [
  {
    q: "O que é o criador de vídeos com IA da Buzzy AI?",
    a: "É a forma de produzir vídeos dentro da BuzzyAI.Video. Você escreve uma ideia ou envia uma imagem e a plataforma cria um clipe com mais de 30 modelos de IA em uma única tela.",
  },
  {
    q: "Preciso saber editar vídeo?",
    a: "Não. O Director Canvas reúne roteiro, storyboard, câmera e iluminação em um só lugar, para que qualquer pessoa possa dirigir um clipe.",
  },
  {
    q: "Quais modelos posso usar?",
    a: "São mais de 30 modelos de vídeo e imagem, incluindo MAGI-2, Seedance 2.5, Veo 3.1, Kling, Wan, MiniMax H3, Runway e Grok Imagine. A disponibilidade exata depende do plano.",
  },
  {
    q: "Posso criar um vídeo a partir de uma imagem?",
    a: "Sim. Você pode usar uma imagem como referência de estilo e movimento, ou começar apenas com texto.",
  },
  {
    q: "Onde começo?",
    a: "Acesse gen.buzzyai.video, crie uma conta com e-mail ou Google e abra a tela. Este site é informativo e de preços.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "pt-BR",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function BrHomePage() {
  return (
    <>
      <section className={`${styles.hero} film-grain`}>
        <div className={styles.glow} />
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow">Buzzy AI · Criador de Vídeos com IA</span>
          <h1 className={styles.title}>
            Crie vídeos virais com a <span className="gold">Buzzy AI</span>
          </h1>
          <p className={styles.sub}>
            O criador de vídeos com IA da Buzzy AI reúne tudo em um só lugar:
            escreva uma ideia, escolha entre mais de 30 modelos de IA e gere um
            clipe com câmera, luz e som. Sem linha do tempo e sem complicação.
          </p>
          <a href="https://gen.buzzyai.video" className="btn btn-primary">
            Comece a criar
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">O que você pode fazer</span>
          <h2 className="section-title">
            Tudo que você precisa para <span className="gold">criar vídeos</span>
          </h2>
          <p className="section-sub">
            Do texto ao clipe, da imagem ao movimento: uma única plataforma para
            cada tipo de vídeo.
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
          <span className="eyebrow">Modelo em destaque</span>
          <h2 className="section-title">
            MAGI-2: <span className="gold">qualidade superior</span> por muito menos
          </h2>
          <p className="section-sub">
            Um dos modelos disponíveis no criador de vídeos com IA da Buzzy AI;
            ideal quando você precisa fazer muitos testes.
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
          <span className="eyebrow">Como funciona</span>
          <h2 className="section-title">
            Da ideia ao vídeo em <span className="gold">três passos</span>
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
          <span className="eyebrow">Perguntas frequentes</span>
          <h2 className="section-title">
            Tudo sobre o <span className="gold">criador de vídeos Buzzy AI</span>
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
            <a href="/pricing">Ver preços</a>
            <a href="/director">Director Canvas</a>
            <a href="/faq">Mais perguntas</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.cta}>
            <h2>
              Comece hoje a <span className="gold">criar vídeos</span>
            </h2>
            <p>Abra a tela em gen.buzzyai.video e crie seu primeiro clipe.</p>
            <a href="https://gen.buzzyai.video" className="btn btn-primary">
              Ir para o estúdio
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
