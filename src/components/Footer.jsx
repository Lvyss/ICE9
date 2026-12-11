import { IconGitHub, IconLinkedIn, IconInstagram } from "../icons";

const FOOTER_COPY = {
  en: {
    links: ["Home", "Team", "Projects", "Contact"],
    copy: "© 2026 ICE9 · Universitas Negeri Malang, Indonesia.",
  },
  id: {
    links: ["Beranda", "Tim", "Proyek", "Kontak"],
    copy: "© 2026 ICE9 · Universitas Negeri Malang, Indonesia.",
  },
};

export default function Footer({ lang = "en" }) {
  const t = FOOTER_COPY[lang] || FOOTER_COPY.en;
  const hrefs = ["#home", "#about", "#project", "#contact"];
  const socials = [
    { label: "GitHub",    icon: <IconGitHub /> },
    { label: "LinkedIn",  icon: <IconLinkedIn /> },
    { label: "Instagram", icon: <IconInstagram /> },
  ];
  return (
    <footer className="footer-glass">
      <div className="flex flex-col items-center justify-between max-w-6xl gap-5 px-6 py-8 mx-auto md:flex-row">
        <a href="#home" className="flex items-center gap-2.5">
          <img
            src="/um-logo.png"
            alt="Logo Universitas Negeri Malang"
            style={{ width: 28, height: 28, objectFit: "contain", flexShrink: 0 }}
          />
          <span style={{ fontSize: "0.92rem", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            ICE<span style={{ color: "var(--accent)" }}>9</span>
          </span>
        </a>

        <div style={{ display: "flex", gap: 28 }}>
          {hrefs.map((href, i) => (
            <a key={href} href={href} className="nav-link" style={{ fontSize: "0.78rem" }}>{t.links[i]}</a>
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
          {t.copy}
        </p>
      </div>
    </footer>
  );
}