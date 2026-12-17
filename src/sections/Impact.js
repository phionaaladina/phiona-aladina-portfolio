import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { testimonials } from "../content";
import { Section, SectionHead } from "../components/Section";

/* ── Testimonials: one line each, full words on demand ── */
const QuoteCard = ({ t, i }) => {
  const [full, setFull] = useState(false);
  const who = t.name || t.attribution;
  const id = `q-${i}`;
  return (
    <figure className={`quote quote--${["blue", "orange", "gray"][i % 3]}`}>
      <span className="quote-mark" aria-hidden="true">“</span>
      <blockquote id={id}><p>{full ? t.quote : t.highlight}</p></blockquote>
      <figcaption>
        <span className="quote-avatar" aria-hidden="true">{t.name ? t.name.charAt(0) : "•"}</span>
        <span className="quote-who">
          <span className="quote-name">{who}</span>
          {t.context && <span className="quote-context">{t.context}</span>}
        </span>
        {t.quote !== t.highlight && (
          <button type="button" className="quote-more" aria-expanded={full} aria-controls={id} onClick={() => setFull((f) => !f)}>
            {full ? "Less" : "Read more"}
          </button>
        )}
      </figcaption>
    </figure>
  );
};

const FIRST = 3;
const Testimonials = () => {
  const [all, setAll] = useState(false);
  const list = all ? testimonials : testimonials.slice(0, FIRST);
  return (
    <div className="testimonials">
      <div className="quotes">
        {list.map((t, i) => <QuoteCard key={t.name || t.attribution} t={t} i={i} />)}
      </div>
      <div className="quotes-foot">
        {testimonials.length > FIRST && (
          <button type="button" className="btn btn--outline btn--sm" aria-expanded={all} onClick={() => setAll((a) => !a)}>
            {all ? "Show fewer" : `More stories (${testimonials.length - FIRST})`}
            <ChevronDown size={16} aria-hidden="true" className={all ? "is-flipped" : ""} />
          </button>
        )}
        <p className="permission-note">Shared with permission from the learners.</p>
      </div>
    </div>
  );
};

const Impact = () => (
  <Section id="impact" className="impact" labelledBy="impact-title">
    <SectionHead id="impact-title" label="Testimonials" title="What learners say" align="center" />
    <Testimonials />
  </Section>
);

export default Impact;
