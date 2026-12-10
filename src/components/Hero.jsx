import { IconArrow } from "../icons";

export default function Hero() {
  return (
    <section id="home" className="relative flex items-end min-h-screen px-6 pb-24 overflow-hidden" style={{ paddingTop: "7rem" }}>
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
        <div style={{ maxWidth: 640 }}>
          <div className="flex items-center gap-3 mb-10">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
            <span className="label-sm">Kolektif Teknologi &amp; Desain</span>
          </div>

          <h1 className="mb-8 display-xl">
            Kami membangun<br/>
            produk digital<br/>
            <em>yang bertahan.</em>
          </h1>

          <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: 480, fontWeight: 400, marginBottom: "2.5rem" }}>
            ICE9 menggabungkan disiplin rekayasa dengan kepekaan estetika untuk menghasilkan perangkat lunak yang bukan hanya berjalan dengan baik — tetapi juga terasa tepat.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#project" className="btn-primary">Lihat Proyek Kami</a>
            <a href="#about"   className="btn-ghost">Kenali Tim <IconArrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}