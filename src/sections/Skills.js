import React from "react";
import { ClipboardList, Code2, FlaskConical, GitBranch, PenTool, Rocket, ShieldCheck } from "lucide-react";
import { stack, workflow } from "../content";
import { Section, SectionHead } from "../components/Section";
import ScrollReveal from "../components/ScrollReveal";
import TechLogo from "../components/TechLogo";

const STEP_ICONS = { Plan: ClipboardList, Design: PenTool, Build: Code2, Git: GitBranch, Secure: ShieldCheck, Test: FlaskConical, Launch: Rocket };

const Skills = () => (
  <Section id="skills" className="skills" labelledBy="skills-title">
    <SectionHead id="skills-title" label="My skills" title="What I build with" align="center" />

    <div className="tools">
      {stack.map((s, i) => (
        <ScrollReveal once key={s.title} delay={i * 80} className="tools-row">
          <h3 className="tools-title">{s.title}</h3>
          <ul className="tools-list">
            {s.items.map((t) => <li key={t}><TechLogo name={t} size={34} />{t}</li>)}
          </ul>
        </ScrollReveal>
      ))}
    </div>

    <h3 className="steps-title">How I work</h3>
    <ScrollReveal as="ol" once className="steps">
      {workflow.map((w) => {
        const Icon = STEP_ICONS[w];
        return <li key={w}><span className="step-icon"><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></span>{w}</li>;
      })}
    </ScrollReveal>

  </Section>
);

export default Skills;
