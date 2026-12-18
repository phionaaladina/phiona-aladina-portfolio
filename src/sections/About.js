import React from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { about } from "../content";
import { Section, SectionHead } from "../components/Section";
import Collage from "../components/Collage";
import ScrollReveal from "../components/ScrollReveal";
import TechLogo from "../components/TechLogo";
import { goTo } from "../utils/scroll";

const TILES = [["React", "#1380A8"], ["Laravel", "#E0301E"], ["Django", "#0F7B53"]];

const About = () => (
  <Section id="about" labelledBy="about-title">
    <div className="split">
      <Collage main={about.photo} small={about.photoSmall}>
        {TILES.map(([name, background], i) => (
          <span key={name} className={`tile tile--${i + 1}`} style={{ background }} aria-hidden="true">
            <TechLogo name={name} color="#fff" size={34} />
          </span>
        ))}
      </Collage>
      <div>
        <SectionHead id="about-title" label="About me" title="I build the whole product" />
        <ScrollReveal once className="split-text">
          {about.text.map((t) => <p key={t}>{t}</p>)}
          <div className="edu">
            <span className="edu-icon"><GraduationCap size={24} strokeWidth={1.8} aria-hidden="true" /></span>
            <div>
              <p className="edu-course">{about.education.course}</p>
              <p className="edu-school">{about.education.school} · {about.education.when}</p>
            </div>
          </div>
          <a href="#work" className="btn btn--orange" onClick={goTo("work")}>
            View projects <ArrowRight size={18} aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </div>
  </Section>
);

export default About;
