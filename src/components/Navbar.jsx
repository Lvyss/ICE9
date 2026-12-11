import { useState } from "react";
import { IconArrow, IconMenu } from "../icons";

const NAV_COPY = {
  en: {
    links: ["Home", "Team", "Projects", "Contact"],
    cta: "Contact Us",
    aria: "Primary navigation",
    langAria: "Language selector",
  },
  id: {
    links: ["Beranda", "Tim", "Proyek", "Kontak"],
    cta: "Hubungi Kami",
    aria: "Navigasi utama",
    langAria: "Pilihan bahasa",
  },
};

function LangSwitch({ lang, setLang, ariaLabel }) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center p-0.5 rounded-full"
      style={{
        background: "rgba(255,255,255,0.55)",
        border: "1px solid rgba(255,255,255,0.85)",
      }}
    >
      {["en", "id"].map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            style={{
              padding: "5px 10px",
              borderRadius: 999,
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
              background: active ? "var(--accent)" : "transparent",
              color: active ? "#fff" : "var(--text-secondary)",
            }}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar({ onNavigateHome, lang = "en", setLang, showLangToggle = true }) {
  const [open, setOpen] = useState(false);
  const t = NAV_COPY[lang] || NAV_COPY.en;
  const hrefs = ["#home", "#about", "#project", "#contact"];

  const handleNav = (href) => {
    setOpen(false);
    onNavigateHome?.(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ padding: "16px 20px", pointerEvents: "none" }}>
      <div className="flex items-center justify-between max-w-6xl px-6 mx-auto lg-nav-island" style={{ height: 60, pointerEvents: "all" }}>
        <a href="#home" onClick={() => handleNav("#home")} className="flex items-center gap-3 select-none">
          <img
            src="/um-logo.png"
            alt="Logo Universitas Negeri Malang"
            style={{ width: 34, height: 34, objectFit: "contain", flexShrink: 0 }}
          />
          <span style={{ fontSize: "1.02rem", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            ICE<span style={{ color: "var(--accent)" }}>9</span>
          </span>
        </a>

        <nav aria-label={t.aria} className="items-center hidden md:flex gap-8">
          {hrefs.map((href, i) => (
            <a key={href} href={href} onClick={() => handleNav(href)} className="nav-link" style={{ fontSize: "0.9rem" }}>
              {t.links[i]}
            </a>
          ))}
        </nav>

        <div className="items-center hidden gap-3 md:flex">
          {showLangToggle && setLang && <LangSwitch lang={lang} setLang={setLang} ariaLabel={t.langAria} />}
          <a href="#contact" onClick={() => handleNav("#contact")} className="btn-ghost" style={{ padding: "9px 20px", fontSize: "0.84rem" }}>
            {t.cta} <IconArrow />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {showLangToggle && setLang && <LangSwitch lang={lang} setLang={setLang} ariaLabel={t.langAria} />}
          <button
            type="button"
            className="p-2 rounded-lg"
            style={{ background: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.7)" }}
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <IconMenu />
          </button>
        </div>
      </div>

      <div id="mobile-drawer" className={`md:hidden max-w-6xl mx-auto${open ? " open" : ""}`} style={{ pointerEvents: "all" }}>
        <div className="flex flex-col gap-4 px-6 py-5">
          {hrefs.map((href, i) => (
            <a key={href} href={href} className="nav-link" style={{ fontSize: "0.92rem" }} onClick={() => handleNav(href)}>
              {t.links[i]}
            </a>
          ))}
          <a href="#contact" className="justify-center btn-primary" style={{ marginTop: 4 }} onClick={() => handleNav("#contact")}>
            {t.cta}
          </a>
        </div>
      </div>
    </header>
  );
}