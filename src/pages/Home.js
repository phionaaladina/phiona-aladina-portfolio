import React from "react";
import { Container } from "react-bootstrap";
import { ArrowRight, ArrowDown } from "lucide-react";
import "../styles/Home.css";

const scrollToSection = (event, id) => {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
  window.history.replaceState(null, "", `#${id}`);
};

const Home = () => {
  return (
    <>
    <section className="home-hero">
      {/* Soft decorative background shapes */}
      <div className="hero-bg-shape hero-bg-shape--one" aria-hidden="true" />
      <div className="hero-bg-shape hero-bg-shape--two" aria-hidden="true" />
      <div className="hero-bg-shape hero-bg-shape--three" aria-hidden="true" />

      <Container className="home-hero-container">
        <div className="hero-grid">
          {/* Text column */}
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-main-heading">
                I went from cleaning houses to{" "}
                <span className="hero-accent hero-scribble">
                  building software
                  <svg className="hero-scribble-line" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 14 C 60 4, 110 18, 160 9 S 250 4, 296 11" />
                  </svg>
                </span>.
              </h1>
              <p className="hero-lead">
                Now I help young people use technology to build new possibilities.
              </p>
            </div>

            <div className="hero-card-actions">
              <a
                href="#about"
                onClick={(event) => scrollToSection(event, "about")}
                className="hero-btn-primary"
              >
                My journey <ArrowDown size={18} />
              </a>
              <a
                href="#skills"
                onClick={(event) => scrollToSection(event, "skills")}
                className="hero-btn-outline"
              >
                My work <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Portrait column */}
          <div className="hero-visual">
            <div className="hero-portrait-ring">
              <span className="hero-doodle hero-doodle--star" aria-hidden="true">✦</span>
              <span className="hero-doodle hero-doodle--dot" aria-hidden="true" />
              <p className="hero-note" aria-hidden="true">
                hi, I'm Phiona!
                <svg viewBox="0 0 60 40" className="hero-note-arrow">
                  <path d="M4 6 C 20 4, 40 12, 50 32" />
                  <path d="M42 28 L 50 33 L 53 24" />
                </svg>
              </p>
              <img
                src={process.env.PUBLIC_URL + "/newprof.png"}
                alt="Phiona Aladina"
                className="hero-portrait"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>

    {/* Signature line — the recurring theme, right under the opening */}
    <div className="signature-band">
      <Container>
        <p className="signature-text">
          Where we begin <span className="signature-script">need not determine</span>{" "}
          where we end up.
        </p>
      </Container>
    </div>
    </>
  );
};

export default Home;
