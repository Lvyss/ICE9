import { TEAM } from "../data";
import { useReveal } from "../hooks/useReveal";

function TeamCard({ member, index, delay }) {
  const ref = useReveal();
  return (
    <article ref={ref} className="flex flex-col p-8 lg-surface team-card rounded-3xl reveal" style={{ transitionDelay: delay }}>
      <div className="flex items-center gap-5 mb-6">
        <div className="flex-shrink-0 w-20 h-20 overflow-hidden avatar-wrap rounded-2xl">
          <img
            src={member.avatar}
            alt={`Foto ${member.name}`}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <p className="label-sm">{member.role}</p>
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
      <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{member.bio}</p>
    </article>
  );
}

export default function About() {
  const headerRef = useReveal();
  return (
    <section id="about" className="px-6 py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-16 reveal">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }} />
            <span className="label-sm">Tim Kami</span>
          </div>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1 }}>
              Empat perspektif,<br />satu visi.
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", maxWidth: 380, lineHeight: 1.7 }}>
              Riset lapangan, desain antarmuka, arsitektur data, dan infrastruktur berjalan beriringan dalam satu tim.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {TEAM.map((m, i) => (
            <TeamCard key={m.name} member={m} index={i} delay={`${i * 0.08}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}