import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TanahkuPage from "./pages/TanahkuPage";
import CbtInklusifPage from "./pages/CbtInklusifPage";

const PAGE_TITLES = {
  home_en: "ICE9 — UI/UX Design & Web Engineering Portfolio",
  home_id: "ICE9 — Portofolio Tim UI/UX & Pengembangan Web",
  tanahku: "TANAHKU — Detail Proyek | ICE9",
  "cbt-inklusif": "CBT-INKLUSIF — Detail Proyek | ICE9",
};

export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const titleKey = page === "home" ? `home_${lang}` : page;
    document.title = PAGE_TITLES[titleKey] || PAGE_TITLES.home_en;
    document.documentElement.lang = page === "home" ? lang : "id";
  }, [page, lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const navigateHome = (hash) => {
    if (page !== "home") {
      setPage("home");
      if (hash && hash !== "#home") {
        requestAnimationFrame(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        });
      }
    }
  };

  return (
    <>
      <Navbar
        onNavigateHome={navigateHome}
        lang={page === "home" ? lang : "id"}
        setLang={setLang}
        showLangToggle={page === "home"}
      />
      {page === "home" ? (
        <main>
          <Hero lang={lang} />
          <div className="divider" />
          <About lang={lang} />
          <div className="divider" />
          <Projects onOpenProject={setPage} lang={lang} />
          <div className="divider" />
          <Contact lang={lang} />
        </main>
      ) : page === "tanahku" ? (
        <TanahkuPage onBack={() => setPage("home")} />
      ) : page === "cbt-inklusif" ? (
        <CbtInklusifPage onBack={() => setPage("home")} />
      ) : null}
      <Footer lang={page === "home" ? lang : "id"} />
    </>
  );
}