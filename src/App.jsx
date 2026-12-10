import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TanahkuPage from "./pages/TanahkuPage";

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <>
      <Navbar />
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
      ) : null}
      <Footer />
    </>
  );
}