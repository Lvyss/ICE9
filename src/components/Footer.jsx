import { IconHex, IconGitHub, IconLinkedIn, IconInstagram } from "../icons";

export default function Footer() {
  const socials = [
    { label: "GitHub",    icon: <IconGitHub /> },
    { label: "LinkedIn",  icon: <IconLinkedIn /> },
    { label: "Instagram", icon: <IconInstagram /> },
  ];
  return (
    <footer className="footer-glass">
      <div className="flex flex-col items-center justify-between max-w-6xl gap-5 px-6 py-8 mx-auto md:flex-row">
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