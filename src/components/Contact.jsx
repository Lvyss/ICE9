import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { IconMail, IconPin } from "../icons";

const CONTACT_COPY = {
  en: {
    eyebrow: "Contact",
    h2a: "Have a project",
    h2b: "ready to start?",
    desc: "We don't believe in convoluted briefs. Just tell us your challenge — and we'll figure out the rest together.",
    location: "Malang, Indonesia",
    nameLabel: "Name",
    namePh: "Your name",
    emailLabel: "Email",
    emailPh: "you@email.com",
    msgLabel: "Message",
    msgPh: "Tell us about your project...",
    sending: "Sending…",
    send: "Send Message",
    sent: "✓ Sent — we will get back to you shortly.",
  },
  id: {
    eyebrow: "Kontak",
    h2a: "Punya proyek",
    h2b: "yang siap dimulai?",
    desc: "Kami tidak percaya pada brief yang berbelit. Cukup ceritakan tantangan Anda — dan kami akan mencari tahu sisanya bersama.",
    location: "Malang, Indonesia",
    nameLabel: "Nama",
    namePh: "Nama Anda",
    emailLabel: "Email",
    emailPh: "email@anda.com",
    msgLabel: "Pesan",
    msgPh: "Ceritakan tentang proyek Anda...",
    sending: "Mengirim…",
    send: "Kirim Pesan",
    sent: "✓ Terkirim — kami akan menghubungi Anda segera.",
  },
};

export default function Contact({ lang = "en" }) {
  const leftRef  = useReveal();
  const rightRef = useReveal();
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const t = CONTACT_COPY[lang] || CONTACT_COPY.en;

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); e.target.reset(); }, 1400);
  }

  return (
    <section id="contact" className="relative px-6 py-32 overflow-hidden">
      <div className="absolute top-0 right-0" style={{ width: 256, height: 256, background: "rgba(45,125,210,0.08)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }}/>

      <div className="max-w-6xl mx-auto">
        <div className="grid items-start gap-16 md:grid-cols-2">
          <div ref={leftRef} className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: 32, height: 1, background: "var(--text-muted)" }}/>
              <span className="label-sm">{t.eyebrow}</span>
            </div>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.1, marginBottom: "1.5rem" }}>
              {t.h2a}<br/>{t.h2b}
            </h2>
            <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              {t.desc}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: <IconMail />, text: "halo@ice9.dev" },
                { icon: <IconPin />,  text: t.location },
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

          <div ref={rightRef} className="p-8 lg-surface rounded-3xl reveal" style={{ transitionDelay: "0.15s" }}>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{t.nameLabel}</label>
                  <input type="text" className="form-field" placeholder={t.namePh} required />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{t.emailLabel}</label>
                  <input type="email" className="form-field" placeholder={t.emailPh} required />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{t.msgLabel}</label>
                  <textarea className="form-field" rows={4} placeholder={t.msgPh} required style={{ resize: "none" }} />
                </div>

                {!sent ? (
                  <button type="submit" className="btn-primary" style={{ justifyContent: "center", marginTop: 4, width: "100%", padding: "14px", opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    {loading ? t.sending : t.send}
                  </button>
                ) : (
                  <p style={{ textAlign: "center", fontSize: "0.82rem", color: "var(--accent)", padding: "8px 0" }}>
                    {t.sent}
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