import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Heart, Sprout, Code2 } from "lucide-react";
import { forms, insights } from "../content";
import { Section, SectionHead } from "../components/Section";
import ScrollReveal from "../components/ScrollReveal";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ICONS = { Life: Heart, Growth: Sprout, Tech: Code2 };

// Signups go to Web3Forms, which emails each one. The success message is
// shown only when the service confirms it received the signup.
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | error | invalid
  const [botcheck, setBotcheck] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setState("invalid");
    if (botcheck) return undefined;
    setState("sending");
    try {
      const res = await fetch(forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: forms.web3formsKey,
          subject: "Newsletter signup: Tech. Life. Growth.",
          from_name: "phionaaladina.com newsletter",
          email: email.trim(),
          message: `New newsletter signup: ${email.trim()}`,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  const msg = { invalid: "Please enter a valid email address.", error: "Signup didn't go through. Please try again." }[state];

  return (
    <ScrollReveal once className="newsletter">
      <div>
        <h3 className="newsletter-title">One tool. One lesson. One learner win.</h3>
        <p className="newsletter-sub">Occasional emails. No spam.</p>
      </div>
      {state === "done" ? (
        <p className="newsletter-done" role="status">You're in. Thank you!</p>
      ) : (
        <form className="newsletter-form" onSubmit={submit} noValidate>
          <label htmlFor="nl-email" className="visually-hidden">Email address</label>
          <input
            id="nl-email" type="email" className="input" placeholder="Your email" autoComplete="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (state === "invalid") setState("idle"); }}
            aria-invalid={state === "invalid"} aria-describedby={msg ? "nl-msg" : undefined} required
          />
          <input type="checkbox" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} />
          <button type="submit" className="btn btn--orange" disabled={state === "sending"}>
            {state === "sending" ? "Joining…" : "Join"} <ArrowRight size={16} aria-hidden="true" />
          </button>
          {msg && <p id="nl-msg" className="newsletter-error" role="alert">{msg}</p>}
        </form>
      )}
    </ScrollReveal>
  );
};

const Insights = () => (
  <Section id="insights" className="insights" labelledBy="insights-title">
    <SectionHead id="insights-title" label="What I share" title={<>Tech. <span className="hl">Life.</span> <span className="hl-blue">Growth.</span></>} align="center" />

    <ul className="pillars">
      {insights.categories.map((c, i) => {
        const Icon = ICONS[c.title];
        return (
          <ScrollReveal as="li" once key={c.title} delay={i * 90} className={`pillar pillar--${c.tone}`}>
            <span className="pillar-icon" aria-hidden="true"><Icon size={24} strokeWidth={1.8} /></span>
            <h3 className="pillar-title">{c.title}</h3>
            <p className="pillar-text">{c.text}</p>
          </ScrollReveal>
        );
      })}
    </ul>

    {insights.posts.length > 0 && (
      <ul className="posts">
        {insights.posts.map((p) => (
          <li key={p.url}>
            <a className="post" href={p.url} target="_blank" rel="noopener noreferrer">
              <span className="post-meta">{p.category} · {p.type}</span>
              <span className="post-title">{p.title}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    )}

    <Newsletter />
  </Section>
);

export default Insights;
