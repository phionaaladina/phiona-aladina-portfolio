import React from "react";
import ScrollReveal from "./ScrollReveal";

// Shared section heading: small mono label, large heading, optional intro
export const SectionHead = ({ label, title, intro, id, align = "left", tone }) => (
  <ScrollReveal once className={`s-head s-head--${align}${tone ? ` s-head--${tone}` : ""}`}>
    <p className="s-label">{label}</p>
    <h2 className="s-title" id={id}>{title}</h2>
    {intro && <p className="s-intro">{intro}</p>}
  </ScrollReveal>
);

// A page section with the standard container and spacing
export const Section = ({ id, className = "", labelledBy, children }) => (
  <section id={id} className={`section ${className}`} aria-labelledby={labelledBy}>
    <div className="wrap">{children}</div>
  </section>
);
