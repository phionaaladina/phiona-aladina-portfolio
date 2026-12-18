import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Github } from "lucide-react";
import { nav, site, socials } from "../content";
import { goTo, SECTION_IDS } from "../utils/scroll";

// Which nav item a section belongs to
const github = socials.find((s) => s.id === "github" && s.url);

const NAV_FOR = { home: null, work: "work", skills: "skills", about: "about", contact: "contact" };

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Scroll spy: the active section is the last one whose top has passed
  // a line just below the header.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) return setActive("contact");
      const line = window.innerHeight * 0.3;
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(NAV_FOR[current]);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close the mobile menu with Escape, and when resizing to desktop
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#home" className="nav-brand" onClick={goTo("home", close)} aria-label={`${site.name}, back to top`}>
          {site.brand}<span className="nav-brand-dot" aria-hidden="true">.</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
        </button>

        <nav id="nav-menu" className="nav-menu" aria-label="Main">
          <ul className="nav-list">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`nav-link${active === id ? " is-active" : ""}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={goTo(id, close)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {github && (
            <a href={github.url} className="nav-github" target="_blank" rel="noopener noreferrer" onClick={close}>
              <Github size={20} strokeWidth={1.8} aria-hidden="true" />
              <span className="nav-github-text">GitHub</span>
            </a>
          )}
          <a href={site.resume} className="btn btn--primary btn--sm nav-resume" target="_blank" rel="noopener noreferrer" onClick={close}>
            Resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
