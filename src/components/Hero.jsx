import { useState } from "react";
import { IconArrow } from "../icons";

const HERO_COPY = {
  en: {
    eyebrow: "Tech & Design Collective",
    h1a: "We build",
    h1b: "digital products",
    h1em: "that endure.",
    desc: "ICE9 blends engineering discipline with aesthetic sensibility to craft software that doesn't just work well — it feels right.",
    primary: "Explore Our Work",
    secondary: "Meet the Team",
    hint: "Click photo to flip",
    ariaNext: "Next field photo",
  },
  id: {
    eyebrow: "Kolektif Teknologi & Desain",
    h1a: "Kami membangun",
    h1b: "produk digital",
    h1em: "yang bertahan.",
    desc: "ICE9 menggabungkan disiplin rekayasa dengan kepekaan estetika untuk menghasilkan perangkat lunak yang bukan hanya berjalan dengan baik — tetapi juga terasa tepat.",
    primary: "Lihat Proyek Kami",
    secondary: "Kenali Tim",
    hint: "Klik foto untuk geser",
    ariaNext: "Foto lapangan berikutnya",
  },
};

const PHOTOS = [
  { src: "/gallery/field-team.jpg", en: "Field research · Bumiaji, Batu", id: "Riset lapangan · Bumiaji, Batu", pos: "center 35%" },
  { src: "/gallery/team-hangout.jpg", en: "Post-interview debrief · ICE9", id: "Diskusi usai wawancara · ICE9", pos: "center 30%" },
  { src: "/gallery/bumiaji-rain.jpg", en: "Rainy slopes · Giripurno", id: "Lereng hujan · Giripurno", pos: "center 30%" },
  { src: "/gallery/malang-morning.jpg", en: "Sunday morning · Malang", id: "Pagi di Malang", pos: "center 55%" },
  { src: "/gallery/station-trip.jpg", en: "On the road · Field trip", id: "Di perjalanan · Riset lapangan", pos: "center 50%" },
];

const STACK_TRANSFORMS = [
  { rot: -2, x: 0, y: 0, scale: 1 },
  { rot: 4.5, x: 10, y: 6, scale: 0.96 },
  { rot: -5.5, x: -10, y: 12, scale: 0.92 },
  { rot: 2.5, x: 6, y: 16, scale: 0.88 },
  { rot: -3, x: -6, y: 20, scale: 0.85 },
];

function PhotoStack({ lang, hint, ariaNext }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const next = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => {
      setIndex((i) => (i + 1) % PHOTOS.length);
      setLeaving(false);
    }, 240);
  };

  return (
    <div className="flex flex-col items-center lg:items-end select-none">
      <button
        type="button"
        onClick={next}
        aria-label={`${ariaNext} (${index + 1}/${PHOTOS.length})`}
        className="photo-stack-btn"
        style={{
          position: "relative",
          width: "min(330px, 84vw)",
          height: 380,
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        {PHOTOS.map((photo, i) => {
          const offset = (i - index + PHOTOS.length) % PHOTOS.length;
          const pose = STACK_TRANSFORMS[offset];
          const isTop = offset === 0;
          const transform =
            isTop && leaving
              ? "translate3d(120px, -18px, 0) rotate(12deg) scale(0.95)"
              : `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.rot}deg) scale(${pose.scale})`;

          return (
            <div
              key={photo.src}
              className="photo-print"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: PHOTOS.length - offset,
                transform,
                opacity: isTop && leaving ? 0 : offset > 3 ? 0.65 : 1,
                pointerEvents: "none",
              }}
            >
              <div style={{ width: "100%", height: 292, borderRadius: 12, overflow: "hidden", background: "#d4e4f2" }}>
                <img
                  src={photo.src}
                  alt={lang === "en" ? photo.en : photo.id}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: photo.pos, display: "block" }}
                />
              </div>
              <div className="flex items-center justify-between pt-3 px-1">
                <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                  {lang === "en" ? photo.en : photo.id}
                </span>
                <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--text-muted)", fontFamily: "ui-monospace, monospace" }}>
                  0{i + 1}/0{PHOTOS.length}
                </span>
              </div>
            </div>
          );
        })}
      </button>

      <div className="flex items-center justify-between mt-7 px-1" style={{ width: "min(330px, 84vw)" }}>
        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{hint} →</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {PHOTOS.map((p, i) => (
            <span
              key={p.src}
              style={{
                width: i === index ? 18 : 6,
                height: 6,
                borderRadius: 999,
                background: i === index ? "var(--accent)" : "rgba(45,125,210,0.25)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ lang = "en" }) {
  const t = HERO_COPY[lang] || HERO_COPY.en;
  return (
    <section id="home" className="relative flex items-center min-h-screen px-6 pb-20 overflow-hidden" style={{ paddingTop: "7.5rem" }}>
      <svg className="hero-wave" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="blur-wave"><feGaussianBlur stdDeviation="30"/></filter>
          <linearGradient id="wave1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.5)"/>
            <stop offset="100%" stopColor="rgba(180,218,248,0.2)"/>
          </linearGradient>
          <linearGradient id="wave2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)"/>
            <stop offset="100%" stopColor="rgba(160,205,240,0.15)"/>
          </linearGradient>
        </defs>
        <rect x="680" y="80" width="680" height="680" rx="48" fill="url(#wave1)" filter="url(#blur-wave)" opacity="0.7"/>
        <rect x="820" y="160" width="440" height="440" rx="36" fill="url(#wave2)" opacity="0.6"/>
        <path d="M0 640 Q360 560 720 620 Q1080 680 1440 600" stroke="rgba(255,255,255,0.5)" strokeWidth="1" fill="none"/>
        <path d="M0 700 Q400 640 800 680 Q1100 700 1440 650" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="none"/>
      </svg>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7" style={{ maxWidth: 620 }}>
            <div className="flex items-center gap-3 mb-10">
              <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
              <span className="label-sm">{t.eyebrow}</span>
            </div>

            <h1 className="mb-8 display-xl">
              {t.h1a}<br/>
              {t.h1b}<br/>
              <em>{t.h1em}</em>
            </h1>

            <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: 480, fontWeight: 400, marginBottom: "2.5rem" }}>
              {t.desc}
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#project" className="btn-primary">{t.primary}</a>
              <a href="#about"   className="btn-ghost">{t.secondary} <IconArrow /></a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PhotoStack lang={lang} hint={t.hint} ariaNext={t.ariaNext} />
          </div>
        </div>
      </div>
    </section>
  );
}