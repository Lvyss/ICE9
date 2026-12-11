import { TEAM } from "../data";
import { useReveal } from "../hooks/useReveal";

const ABOUT_COPY = {
  en: {
    eyebrow: "Our Team",
    h2a: "Four perspectives,",
    h2b: "one vision.",
    sub: "Field research, interface design, data architecture, and infrastructure moving together as one team.",
  },
  id: {
    eyebrow: "Tim Kami",
    h2a: "Empat perspektif,",
    h2b: "satu visi.",
    sub: "Riset lapangan, desain antarmuka, arsitektur data, dan infrastruktur berjalan beriringan dalam satu tim.",
  },
};

function TeamCard({ member, index, delay, lang }) {
  const ref = useReveal();
  const role = lang === "en" ? member.role_en : member.role;
  const bio = lang === "en" ? member.bio_en : member.bio;
  return (
    <article ref={ref} className="flex flex-col p-8 lg-surface team-card rounded-3xl reveal" style={{ transitionDelay: delay }}>
      <div className="flex items-center gap-5 mb-6">
        <div className="flex-shrink-0 w-20 h-20 overflow-hidden avatar-wrap rounded-2xl">
          <img
            src={member.avatar}
            alt={member.name}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <p className="label-sm">{role}</p>
            <span style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--text-muted)", fontFamily: "ui-monospace, monospace" }}>
              0{index + 1}
            </span>
          </div>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", lineHeight: 1.25 }}>
            {member.name}
          </h3>
        </div>
      </div>

      <div style={{ height: 1, background: "rgba(45,125,210,0.12)", marginBottom: "1.15rem" }} />
      <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{bio}</p>
    </article>
  );
}

export default function About({ lang = "en" }) {
  const headerRef = useReveal();
  const t = ABOUT_COPY[lang] || ABOUT_COPY.en;
  return (
    <section id="about" className="px-6 py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-16 reveal">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }} />
            <span className="label-sm">{t.eyebrow}</span>
          </div>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1 }}>
              {t.h2a}<br />{t.h2b}
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", maxWidth: 380, lineHeight: 1.7 }}>
              {t.sub}
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {TEAM.map((m, i) => (
            <TeamCard key={m.name} member={m} index={i} delay={`${i * 0.08}s`} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}