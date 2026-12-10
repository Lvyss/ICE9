import { PROJECTS } from "../data";
import { useReveal } from "../hooks/useReveal";
import { IconArrow } from "../icons";

function ProjectCard({ project, delay, onOpen }) {
  const ref = useReveal();
  const isInternal = project.internal === "tanahku";

  const handleClick = (e) => {
    if (isInternal) {
      e.preventDefault();
      onOpen(project.internal);
    }
  };

  return (
    <div ref={ref} className="flex flex-col overflow-hidden lg-surface project-card rounded-3xl reveal" style={{ transitionDelay: delay }}>
      <div className="proj-img-wrap">
        <img src={project.img} alt={project.title} />
      </div>
      <div className="flex flex-col flex-1 p-8">
        <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "0.6rem" }}>
          {project.title}
        </h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1.2rem", flex: 1 }}>
          {project.desc}
        </p>
        <div className="tech-list" style={{ marginBottom: "1.8rem" }}>
          {project.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
        </div>
        <a href={project.href} onClick={handleClick} className="btn-ghost" style={{ width: "fit-content" }}>
          Selengkapnya <IconArrow />
        </a>
      </div>
    </div>
  );
}

export default function Projects({ onOpenProject }) {
  const headerRef = useReveal();
  return (
    <section id="project" className="px-6 py-32">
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

        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={`${i * 0.1}s`} onOpen={onOpenProject} />
          ))}
        </div>
      </div>
    </section>
  );
}