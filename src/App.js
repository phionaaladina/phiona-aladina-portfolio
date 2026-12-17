import React, { useEffect } from "react";

import "./index.css";
import "./styles/site.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import AccessibilityWidget from "./components/AccessibilityWidget";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Work from "./sections/Work";
import Skills from "./sections/Skills";
import Impact from "./sections/Impact";
import Contact from "./sections/Contact";

import { scrollToId, SECTION_IDS } from "./utils/scroll";

// Old multi-page URLs (/about, /projects …) now land on the matching section
const LEGACY_PATHS = { projects: "work", services: "skills", "learner-stories": "impact" };

function App() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const path = window.location.pathname.replace(/^\/|\/$/g, "");
    const target = SECTION_IDS.includes(hash) ? hash : LEGACY_PATHS[path] || (SECTION_IDS.includes(path) ? path : null);
    if (path) window.history.replaceState(null, "", `/${target ? `#${target}` : ""}`);
    if (target && target !== "home") {
      const t = setTimeout(() => scrollToId(target, { instant: true }), 120);
      return () => clearTimeout(t);
    }
    return undefined;
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Impact />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <AccessibilityWidget />
    </>
  );
}

export default App;
