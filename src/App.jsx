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
  home: "ICE9 — Portofolio Tim UI/UX & Pengembangan Web",
  tanahku: "TANAHKU — Detail Proyek | ICE9",
  "cbt-inklusif": "CBT-INKLUSIF — Detail Proyek | ICE9",
};

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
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
      <Navbar onNavigateHome={navigateHome} />
      {page === "home" ? (
        <main>
          <Hero />
          <div className="divider" />
          <About />
          <div className="divider" />
          <Projects onOpenProject={setPage} />
          <div className="divider" />
          <Contact />
        </main>
      ) : page === "tanahku" ? (
        <TanahkuPage onBack={() => setPage("home")} />
      ) : page === "cbt-inklusif" ? (
        <CbtInklusifPage onBack={() => setPage("home")} />
      ) : null}
      <Footer />
    </>
  );
}