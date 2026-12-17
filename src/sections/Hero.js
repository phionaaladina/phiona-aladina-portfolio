import React from "react";
import { ArrowRight } from "lucide-react";
import { about, coreTech, hero } from "../content";
import { goTo } from "../utils/scroll";

const Hero = () => (
  <section id="home" className="hero" aria-labelledby="hero-title">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          Full Stack <span className="hl-blue">Developer</span>
        </h1>
        <p className="hero-sub">I build complete web apps, from the first screen to the live server.</p>
        <div className="hero-ctas">
          <a href="#work" className="btn btn--orange" onClick={goTo("work")}>
            View projects <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn--ghost" onClick={goTo("contact")}>Contact me</a>
        </div>
        <ul className="hero-tech" aria-label="Core technologies">
          {coreTech.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <div className="hero-visual">
        <img className="hero-photo" src={hero.portrait} alt={hero.portraitAlt} width="1100" height="960" fetchPriority="high" />
        <ul className="hero-facts" aria-label="In numbers">
          {about.facts.map((f) => (
            <li className="float-card" key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
