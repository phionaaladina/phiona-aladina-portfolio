import React from "react";
import { experience, experiencePhotos, stats } from "../content";
import { Section, SectionHead } from "../components/Section";
import Collage from "../components/Collage";
import ScrollReveal from "../components/ScrollReveal";

const Experience = () => (
  <Section id="experience" labelledBy="experience-title">
    <div className="split split--flip">
      <Collage main={experiencePhotos.main} small={experiencePhotos.small}>
        <p className="float-card float-card--exp"><strong>{stats[0].value}{stats[0].suffix}</strong><span>{stats[0].label}</span></p>
      </Collage>
      <div>
        <SectionHead id="experience-title" label="Experience and education" title="I also teach tech" />
        <ol className="jobs">
          {experience.map((e) => (
            <ScrollReveal as="li" once key={e.title} className="job">
              <p className="job-when">{e.when}</p>
              <h3 className="job-title">{e.title}</h3>
              <p className="job-where">{e.where}</p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </div>
  </Section>
);

export default Experience;
