import { useState } from "react";
import { IconHex, IconArrow, IconMenu } from "../icons";

export default function Navbar({ onNavigateHome }) {
  const [open, setOpen] = useState(false);
  const handleNav = (href) => {
    setOpen(false);
    onNavigateHome?.(href);
  };
  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ padding: "14px 16px", pointerEvents: "none" }}>
      <div className="flex items-center justify-between max-w-5xl px-5 mx-auto lg-nav-island" style={{ height: 48, pointerEvents: "all" }}>
        <a href="#home" onClick={() => handleNav("#home")} className="flex items-center gap-2 select-none">
          <div style={{ width: 26, height: 26, borderRadius: 7, background: "linear-gradient(145deg,#5ba4e0,#2d7dd2)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(45,125,210,0.35)" }}>
            <IconHex />
          </div>
          <span style={{ fontSize: "0.9rem", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            ICE<span style={{ color: "var(--accent)" }}>9</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="items-center hidden md:flex gap-7">
          {["#home", "#about", "#project", "#contact"].map((href, i) => (
            <a key={href} href={href} onClick={() => handleNav(href)} className="nav-link">
              {["Beranda", "Tim", "Proyek", "Kontak"][i]}
            </a>
          ))}
        </nav>

        <a href="#contact" onClick={() => handleNav("#contact")} className="hidden btn-ghost md:inline-flex" style={{ padding: "8px 18px", fontSize: "0.78rem" }}>
          Hubungi Kami <IconArrow />
        </a>

        <button type="button" className="md:hidden p-1.5 rounded-lg" style={{ background: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.7)" }} onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>
          <IconMenu />
        </button>
      </div>

      <div id="mobile-drawer" className={`md:hidden max-w-5xl mx-auto${open ? " open" : ""}`} style={{ pointerEvents: "all" }}>
        <div className="flex flex-col gap-4 px-5 py-4">
          {["#home", "#about", "#project", "#contact"].map((href, i) => (
            <a key={href} href={href} className="nav-link" onClick={() => handleNav(href)}>
              {["Beranda", "Tim", "Proyek", "Kontak"][i]}
            </a>
          ))}
          <a href="#contact" className="justify-center btn-primary" style={{ marginTop: 4 }} onClick={() => handleNav("#contact")}>
            Hubungi Kami
          </a>
        </div>
      </div>
    </header>
  );
}