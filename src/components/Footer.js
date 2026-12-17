import React from "react";
import { site, socials } from "../content";
import { goTo } from "../utils/scroll";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "impact", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="footer-logo">{site.brand.toUpperCase()}</p>
          <p className="footer-title">{site.title}</p>
          <p className="footer-theme">{site.theme}</p>
        </div>
        <p className="footer-signature">“{site.signature}”</p>
      </div>

      <div className="footer-mid">
        <nav aria-label="Footer">
          <ul className="footer-links">
            {links.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`} onClick={goTo(id)}>{label}</a></li>
            ))}
            <li><a href={site.resume} target="_blank" rel="noopener noreferrer">Resume</a></li>
          </ul>
        </nav>
        <ul className="footer-links footer-socials">
          {socials.filter((s) => s.url).map((s) => (
            <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
          ))}
        </ul>
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
