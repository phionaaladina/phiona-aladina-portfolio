import React from "react";
import { ArrowUpRight, Check, Github } from "lucide-react";
import { projects } from "../content";
import { Section, SectionHead } from "../components/Section";
import ScrollReveal from "../components/ScrollReveal";

// One open row per project.
// Picture and text swap sides on every other row.
const ProjectRow = ({ p, flip }) => (
  <ScrollReveal as="article" animation="fade" threshold={0.2} once className={`project${flip ? " project--flip" : ""}`} aria-labelledby={`project-${p.id}`}>
    <div className="project-body">
      <p className="project-cat">{p.category}</p>
      <h3 className="project-name" id={`project-${p.id}`}>{p.name}</h3>
      <ul className="project-points" aria-label="What I built">
        {p.highlights.map((h) => <li key={h}><Check size={16} aria-hidden="true" />{h}</li>)}
      </ul>
      <p className="project-tech"><span className="visually-hidden">Built with </span>{p.tech.join(" · ")}</p>
      <div className="project-links">
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
          View project <ArrowUpRight size={16} aria-hidden="true" />
          <span className="visually-hidden"> {p.name} (opens in a new tab)</span>
        </a>
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">
            <Github size={16} aria-hidden="true" /> Code
            <span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
    <div className="project-shot">
      {/* Mouse shortcut to the same place as "View project", so keyboards skip it */}
      <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-frame" tabIndex={-1}>
        <img src={p.image} alt={p.imageAlt} loading="lazy" width="1350" height="631" />
      </a>
    </div>
  </ScrollReveal>
);

const Work = () => (
  <Section id="work" className="work" labelledBy="work-title">
    <SectionHead id="work-title" label="Projects" title="Built and shipped" align="center" />
    <div className="projects">
      {projects.map((p, i) => <ProjectRow key={p.id} p={p} flip={i % 2 === 1} />)}
    </div>
  </Section>
);

export default Work;
