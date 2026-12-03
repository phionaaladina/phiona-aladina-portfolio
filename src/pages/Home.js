import React from "react";
import { Container } from "react-bootstrap";
import { ArrowRight } from "lucide-react";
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
        <Container>
          <div className="hero-grid">
            <div className="hero-content">
              <p className="hero-path">
                I wanted to be a doctor.
                <br />
                Life made me a cleaner, a beautician and a nanny.
              </p>
              <h1 className="hero-main-heading">
                Then I found <span className="hero-accent">tech</span>.
              </h1>
              <p className="hero-lead">
                Now I build digital products and help young people use technology
                to create new possibilities.
              </p>
              <a
                href="#projects"
                onClick={(event) => scrollToSection(event, "projects")}
                className="hero-cta"
              >
                Explore my work <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>

            <figure className="hero-visual">
              <img
                src={process.env.PUBLIC_URL + "/newprof.png"}
                alt="Phiona Aladina"
                className="hero-portrait"
              />
            </figure>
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
