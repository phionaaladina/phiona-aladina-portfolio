import React from "react";
import { journey } from "../content";
import { Section, SectionHead } from "../components/Section";
import ScrollReveal from "../components/ScrollReveal";

const Journey = () => (
  <Section id="about" className="journey" labelledBy="about-title">
    <div className="journey-top">
      <SectionHead id="about-title" label="About" title={"My road into tech"} />
      <ScrollReveal once animation="zoom-in" className="journey-photo">
        <img src={journey.photo} alt={journey.photoAlt} width="810" height="1080" loading="lazy" />
      </ScrollReveal>
    </div>

    <ol className="chapters">
      {journey.chapters.map((c, i) => (
        <ScrollReveal as="li" once key={c.n} delay={i * 80} className={`chapter chapter--${i + 1}`}>
          <span className="chapter-n" aria-hidden="true">{c.n}</span>
          <h3 className="chapter-title">{c.title}</h3>
          <p className="chapter-text">{c.text}</p>
        </ScrollReveal>
      ))}
    </ol>

    <ScrollReveal once>
      <p className="journey-close">Every chapter gave me something <span className="hl">I use today.</span></p>
    </ScrollReveal>
  </Section>
);

export default Journey;
