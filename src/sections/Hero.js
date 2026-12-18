import React from "react";
import { ArrowRight, Github } from "lucide-react";
import { coreTech, hero, socials } from "../content";
import { goTo } from "../utils/scroll";

const github = socials.find((s) => s.id === "github" && s.url);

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
          {github && (
            <a href={github.url} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
              <Github size={18} aria-hidden="true" /> GitHub<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <ul className="hero-tech" aria-label="Core technologies">
          {coreTech.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <div className="hero-visual">
        <img className="hero-photo" src={hero.portrait} alt={hero.portraitAlt} width="1100" height="960" fetchPriority="high" />
      </div>
    </div>
  </section>
);

export default Hero;
