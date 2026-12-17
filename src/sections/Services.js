import React from "react";
import { ArrowRight, Code2, GraduationCap, Sprout } from "lucide-react";
import { services } from "../content";
import { Section, SectionHead } from "../components/Section";
import ScrollReveal from "../components/ScrollReveal";
import { goTo } from "../utils/scroll";

const ICONS = { code: Code2, teach: GraduationCap, empower: Sprout };

const Services = () => (
  <Section id="services" className="services" labelledBy="services-title">
    <SectionHead id="services-title" label="What I do" title={<>Tech is my craft. <span className="hl-blue">Possibility</span> is my purpose.</>} align="center" />

    <div className="services-grid">
      {services.map((s, i) => {
        const Icon = ICONS[s.icon];
        return (
          <ScrollReveal as="article" once key={s.verb} delay={i * 100} className={`service service--${s.icon}`}>
            <span className="service-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.8} /></span>
            <h3 className="service-verb">I {s.verb.toLowerCase()}.</h3>
            <p className="service-title">{s.title}</p>
            <ul className="service-tags" aria-label={`${s.title} includes`}>
              {s.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <a href={`#${s.cta.target}`} className="service-link" onClick={goTo(s.cta.target)}>
              {s.cta.label} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </ScrollReveal>
        );
      })}
    </div>
  </Section>
);

export default Services;
