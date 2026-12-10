import { TEAM } from "../data";
import { useReveal } from "../hooks/useReveal";

function TeamCard({ member, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="flex flex-col p-8 lg-surface team-card rounded-3xl reveal" style={{ transitionDelay: delay }}>
      <div className="flex-shrink-0 w-16 h-16 overflow-hidden avatar-wrap rounded-2xl mb-7">
        <img src={member.avatar} alt={member.name} style={{ width: 64, height: 64, objectFit: "cover" }} />
      </div>
      <p className="mb-2 label-sm">{member.role}</p>
      <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "1rem" }}>
        {member.name}
      </h3>
      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{member.bio}</p>
    </div>
  );
}

export default function About() {
  const headerRef = useReveal();
  return (
    <section id="about" className="px-6 py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-20 reveal">
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
            <span className="label-sm">Tim Kami</span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1 }}>
            Empat perspektif,<br/>satu visi.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TEAM.map((m, i) => (
            <TeamCard key={m.name} member={m} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}