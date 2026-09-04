import { useState, useEffect, useRef } from "react";

/* ── Icon helpers (inline SVG, no extra dep) ─────────────────────── */
const IconHex = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
    <path d="M7 1L12.5 4.25V10.75L7 14L1.5 10.75V4.25L7 1Z" stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M7 1V7.5M1.5 4.25L7 7.5L12.5 4.25" stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);
const IconArrow = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="12" height="8" rx="1.5"/><path d="M1 4.5l6 4 6-4"/>
  </svg>
);
const IconPin = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 1C4.79 1 3 2.79 3 5c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4z"/><circle cx="7" cy="5" r="1.2"/>
  </svg>
);
const IconMenu = () => (
  <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" strokeLinecap="round">
    <line x1="2" y1="5" x2="16" y2="5"/><line x1="2" y1="9" x2="16" y2="9"/><line x1="2" y1="13" x2="16" y2="13"/>
  </svg>
);
const IconGitHub = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
  </svg>
);
const IconLinkedIn = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const IconInstagram = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
);

/* ── useReveal hook ──────────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); } },
      { threshold: 0.1 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── DATA ─────────────────────────────────────────────────────────── */
const TEAM = [
  {
    name: "Eka Nanda Susila",
    role: "Front-End · UI/UX",
    initials: "EN",
    avatar: "https://ui-avatars.com/api/?name=Eka+Nanda&background=dae8f5&color=2d7dd2&size=128&bold=true",
    bio: "Menghidupkan desain ke dalam antarmuka. Eka mengkhususkan diri pada arsitektur komponen front-end yang bersih dan sistem desain yang scalable.",
  },
  {
    name: "Luigy M.C. Liem",
    role: "Full-Stack · Arsitektur",
    initials: "LL",
    avatar: "https://ui-avatars.com/api/?name=Luigy+Liem&background=dae8f5&color=2d7dd2&size=128&bold=true",
    bio: "Penghubung antara layar dan server. Luigy merancang alur data dan pola arsitektur yang memungkinkan produk tumbuh tanpa hambatan teknis.",
  },
  {
    name: "Ihsan Yusuf Adrian",
    role: "Back-End · DevOps",
    initials: "IY",
    avatar: "https://ui-avatars.com/api/?name=Ihsan+Adrian&background=dae8f5&color=2d7dd2&size=128&bold=true",
    bio: "Penjaga keandalan sistem. Ihsan membangun infrastruktur dan pipeline yang memastikan produk siap menghadapi lonjakan trafik kapan pun.",
  },
];

const PROJECTS = [
  {
    title: "NexRoute — Platform Manajemen Logistik",
    desc: "Sistem pelacakan armada berskala nasional secara real-time. Mengoptimalkan rute distribusi, mengurangi pemborosan bahan bakar, dan mempermudah koordinasi antar gudang dalam satu dasbor terpadu.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
    tags: ["Next.js", "PostgreSQL", "TypeScript"],
    href: "#",
  },
  {
    title: "EduTech — Ruang Belajar Digital",
    desc: "Platform kelas virtual modern dengan streaming materi langsung, penilaian otomatis, dan forum diskusi. Dirancang untuk puluhan ribu pelajar dengan antarmuka yang terasa personal dan tidak membebani.",
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=900&auto=format&fit=crop",
    tags: ["React", "Node.js", "Socket.io"],
    href: "#",
  },
];

/* ── NAVBAR ──────────────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ padding: "14px 16px", pointerEvents: "none" }}>
      {/* Island pill */}
      <div className="lg-nav-island max-w-5xl mx-auto px-5 flex items-center justify-between" style={{ height: 48, pointerEvents: "all" }}>
        <a href="#home" className="flex items-center gap-2 select-none">
          <div style={{ width: 26, height: 26, borderRadius: 7, background: "linear-gradient(145deg,#5ba4e0,#2d7dd2)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(45,125,210,0.35)" }}>
            <IconHex />
          </div>
          <span style={{ fontSize: "0.9rem", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            ICE<span style={{ color: "var(--accent)" }}>9</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {["#home", "#about", "#project", "#contact"].map((href, i) => (
            <a key={href} href={href} className="nav-link">
              {["Beranda", "Tim", "Proyek", "Kontak"][i]}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn-ghost hidden md:inline-flex" style={{ padding: "8px 18px", fontSize: "0.78rem" }}>
          Hubungi Kami <IconArrow />
        </a>

        <button className="md:hidden p-1.5 rounded-lg" style={{ background: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.7)" }} onClick={() => setOpen(o => !o)} aria-label="Menu">
          <IconMenu />
        </button>
      </div>

      {/* Mobile drawer */}
      <div id="mobile-drawer" className={`md:hidden max-w-5xl mx-auto${open ? " open" : ""}`} style={{ pointerEvents: "all" }}>
        <div className="px-5 py-4 flex flex-col gap-4">
          {["#home", "#about", "#project", "#contact"].map((href, i) => (
            <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>
              {["Beranda", "Tim", "Proyek", "Kontak"][i]}
            </a>
          ))}
          <a href="#contact" className="btn-primary justify-center" style={{ marginTop: 4 }} onClick={() => setOpen(false)}>
            Hubungi Kami
          </a>
        </div>
      </div>
    </header>
  );
}

/* ── HERO ─────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end pb-24 px-6 overflow-hidden" style={{ paddingTop: "7rem" }}>
      {/* Wave bg */}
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

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div style={{ maxWidth: 640 }}>
          <div className="flex items-center gap-3 mb-10">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
            <span className="label-sm">Kolektif Teknologi &amp; Desain</span>
          </div>

          <h1 className="display-xl mb-8">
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

/* ── ABOUT ────────────────────────────────────────────────────────── */
function TeamCard({ member, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="lg-surface team-card rounded-3xl p-8 reveal flex flex-col" style={{ transitionDelay: delay }}>
      <div className="avatar-wrap w-16 h-16 rounded-2xl mb-7 overflow-hidden flex-shrink-0">
        <img src={member.avatar} alt={member.name} style={{ width: 64, height: 64, objectFit: "cover" }} />
      </div>
      <p className="label-sm mb-2">{member.role}</p>
      <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "1rem" }}>
        {member.name}
      </h3>
      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{member.bio}</p>
    </div>
  );
}

function About() {
  const headerRef = useReveal();
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-20 reveal">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
            <span className="label-sm">Tim Kami</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1 }}>
            Tiga perspektif,<br/>satu visi.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TEAM.map((m, i) => (
            <TeamCard key={m.name} member={m} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PROJECTS ─────────────────────────────────────────────────────── */
function ProjectCard({ project, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="lg-surface project-card rounded-3xl overflow-hidden reveal flex flex-col" style={{ transitionDelay: delay }}>
      <div className="proj-img-wrap">
        <img src={project.img} alt={project.title} />
      </div>
      <div className="p-8 flex flex-col flex-1">
        <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "0.6rem" }}>
          {project.title}
        </h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1.2rem", flex: 1 }}>
          {project.desc}
        </p>
        <div className="tech-list" style={{ marginBottom: "1.8rem" }}>
          {project.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
        </div>
        <a href={project.href} className="btn-ghost" style={{ width: "fit-content" }}>
          Selengkapnya <IconArrow />
        </a>
      </div>
    </div>
  );
}

function Projects() {
  const headerRef = useReveal();
  return (
    <section id="project" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-20 reveal">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
            <span className="label-sm">Proyek</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1 }}>
            Karya yang berbicara<br/>lebih keras dari kata.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CONTACT ──────────────────────────────────────────────────────── */
function Contact() {
  const leftRef  = useReveal();
  const rightRef = useReveal();
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); e.target.reset(); }, 1400);
  }

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0" style={{ width: 256, height: 256, background: "rgba(45,125,210,0.08)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }}/>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div ref={leftRef} className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
              <span className="label-sm">Kontak</span>
            </div>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1, marginBottom: "1.5rem" }}>
              Punya proyek<br/>yang siap dimulai?
            </h2>
            <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              Kami tidak percaya pada brief yang berbelit. Cukup ceritakan tantangan Anda — dan kami akan mencari tahu sisanya bersama.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: <IconMail />, text: "halo@ice9.dev" },
                { icon: <IconPin />,  text: "Jakarta, Indonesia" },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(45,125,210,0.1)", border: "1px solid rgba(45,125,210,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {icon}
                  </div>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div ref={rightRef} className="lg-surface rounded-3xl p-8 reveal" style={{ transitionDelay: "0.15s" }}>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Nama</label>
                  <input type="text" className="form-field" placeholder="Nama Anda" required />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Email</label>
                  <input type="email" className="form-field" placeholder="email@anda.com" required />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Pesan</label>
                  <textarea className="form-field" rows={4} placeholder="Ceritakan tentang proyek Anda..." required style={{ resize: "none" }} />
                </div>

                {!sent ? (
                  <button type="submit" className="btn-primary" style={{ justifyContent: "center", marginTop: 4, width: "100%", padding: "14px", opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    {loading ? "Mengirim…" : "Kirim Pesan"}
                  </button>
                ) : (
                  <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--accent)", padding: "8px 0" }}>
                    ✓ Terkirim — kami akan menghubungi Anda segera.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER ───────────────────────────────────────────────────────── */
function Footer() {
  const socials = [
    { label: "GitHub",    icon: <IconGitHub /> },
    { label: "LinkedIn",  icon: <IconLinkedIn /> },
    { label: "Instagram", icon: <IconInstagram /> },
  ];
  return (
    <footer className="footer-glass">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
        <a href="#home" className="flex items-center gap-2">
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "linear-gradient(145deg,#5ba4e0,#2d7dd2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconHex />
          </div>
          <span style={{ fontSize: "0.88rem", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            ICE<span style={{ color: "var(--accent)" }}>9</span>
          </span>
        </a>

        <div style={{ display: "flex", gap: 28 }}>
          {[["#home","Beranda"],["#about","Tim"],["#project","Proyek"],["#contact","Kontak"]].map(([href, label]) => (
            <a key={href} href={href} className="nav-link" style={{ fontSize: "0.78rem" }}>{label}</a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {socials.map(({ label, icon }) => (
            <a key={label} href="#" aria-label={label} style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", transition: "all 0.2s" }}
              onMouseOver={e => e.currentTarget.style.color = "var(--accent)"}
              onMouseOut={e  => e.currentTarget.style.color = "var(--text-muted)"}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.4)", padding: "16px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "0.73rem", color: "var(--text-muted)", letterSpacing: "0.04em" }}>
          © 2024 ICE9. Dibuat di Jakarta, Indonesia.
        </p>
      </div>
    </footer>
  );
}

/* ── APP ──────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Projects />
        <div className="divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}