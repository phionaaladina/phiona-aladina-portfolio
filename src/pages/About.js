import React from "react";
import { Container } from "react-bootstrap";
import ScrollReveal from "../components/ScrollReveal";
import {
  ArrowDown,
  Stethoscope,
  HeartHandshake,
  Laptop,
  Users,
  Rocket,
} from "lucide-react";
import "../styles/About.css";

const scrollToSection = (event, id) => {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
  window.history.replaceState(null, "", `#${id}`);
};

const journey = [
  {
    icon: Stethoscope,
    title: "The Dream",
    text: "I dreamed of becoming a doctor. Financial challenges cut my medical studies short.",
  },
  {
    icon: HeartHandshake,
    title: "The Hustle",
    text: "Cleaner, beautician, nanny, while supporting myself and my four siblings.",
  },
  {
    icon: Laptop,
    title: "The Discovery",
    text: "Technology opened a new door. I started training others and studied Computer Science on scholarship.",
  },
  {
    icon: Users,
    title: "The Growth",
    text: "Training young women, designing learning programmes and leading makerspace initiatives.",
  },
  {
    icon: Rocket,
    title: "The Now",
    text: "Building software, teaching technology and helping young people find their own possibilities.",
  },
];

const About = () => (
  <section className="about-section" aria-labelledby="about-heading">
    <Container>
      <ScrollReveal animation="fade-up" once>
        <p className="about-eyebrow">My journey</p>
        <h2 id="about-heading" className="about-heading section-accent">
          Not a straight line. <span className="about-name">Still a beautiful journey.</span>
        </h2>
        <p className="about-intro">
          Every chapter taught me something. Every turn opened a different door.
        </p>
      </ScrollReveal>

      {/* ── Horizontal timeline (vertical on mobile) ── */}
      <ol className="tl-list">
        {journey.map(({ icon: Icon, title, text }, i) => (
          <ScrollReveal
            as="li"
            animation="fade"
            duration={300}
            once
            key={title}
            style={{ "--i": i }} /* step index — drives the staggered sequence in About.css */
            className={[
              "tl-item",
              i % 2 === 0 ? "tl-item--title-top" : "tl-item--title-bottom",
              i === journey.length - 1 ? "tl-item--now" : "",
            ].join(" ")}
          >
            <div className="tl-head">
              <span className="tl-num">0{i + 1}</span>
              <h3 className="tl-title">{title}</h3>
            </div>

            <div className="tl-node">
              <span className="tl-icon"><Icon size={22} /></span>
            </div>

            <div className="tl-detail">
              <span className="tl-stem" aria-hidden="true" />
              <p className="tl-text">{text}</p>
            </div>
          </ScrollReveal>
        ))}
      </ol>

      {/* ── Bridge to What I Do (signature line now sits under the hero) ── */}
      <ScrollReveal animation="fade-up" once>
        <div className="about-mission about-mission--compact">
          <a
            href="#skills"
            onClick={(e) => scrollToSection(e, "skills")}
            className="about-cta-ghost"
          >
            Where it brought me <ArrowDown size={15} />
          </a>
        </div>
      </ScrollReveal>
    </Container>
  </section>
);

export default About;
