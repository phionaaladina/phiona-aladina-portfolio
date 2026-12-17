import React from "react";
import ScrollReveal from "./ScrollReveal";

// Large photo with a smaller one overlapping it. Children float on top.
const Collage = ({ main, small, className = "", children }) => (
  <ScrollReveal once animation="fade-left" className={`collage ${className}`}>
    <img className="collage-main" src={main.src} alt={main.alt} loading="lazy" />
    <img className="collage-small" src={small.src} alt={small.alt} loading="lazy" />
    {children}
  </ScrollReveal>
);

export default Collage;
