import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { forms, site, socials } from "../content";
import { Section, SectionHead } from "../components/Section";
import ScrollReveal from "../components/ScrollReveal";
import SocialIcon from "../components/SocialIcon";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TOPICS = ["Job opportunity", "Software project", "Training partnership", "Speaking or talk", "Collaboration", "Something else"];
const EMPTY = { name: "", email: "", topic: "", message: "" };

const validate = (v) => {
  const e = {};
  if (!v.name.trim()) e.name = "Please tell me your name.";
  if (!v.email.trim()) e.email = "Please add your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email address doesn't look right.";
  if (v.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
};

const Field = ({ id, label, optional, error, children }) => (
  <div className={`field${error ? " has-error" : ""}`}>
    <label htmlFor={id} className="field-label">
      {label} {optional && <span className="field-opt">(optional)</span>}
    </label>
    {children}
    {error && <p id={`${id}-err`} className="field-error">{error}</p>}
  </div>
);

const ContactForm = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [botcheck, setBotcheck] = useState(false);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`ct-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (botcheck) return; // honeypot filled: silently ignore bots
    setStatus("sending");
    try {
      const res = await fetch(forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: forms.web3formsKey,
          subject: `Portfolio message${values.topic ? ` (${values.topic})` : ""} from ${values.name.trim()}`,
          from_name: "phionaaladina.com",
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic || "Not specified",
          message: values.message.trim(),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      setValues(EMPTY);
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="contact-form contact-sent" role="status">
        <h3>Message sent. Thank you!</h3>
        <p>I'll reply as soon as I can.</p>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  const describe = (k) => (errors[k] ? `ct-${k}-err` : undefined);

  return (
    <form className="contact-form" onSubmit={submit} noValidate aria-labelledby="contact-form-title">
      <h3 id="contact-form-title" className="visually-hidden">Send a message</h3>
      <div className="field-row">
        <Field id="ct-name" label="Name" error={errors.name}>
          <input id="ct-name" className="input" autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={describe("name")} required />
        </Field>
        <Field id="ct-email" label="Email" error={errors.email}>
          <input id="ct-email" type="email" className="input" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={describe("email")} required />
        </Field>
      </div>
      <Field id="ct-topic" label="Topic" optional>
        <select id="ct-topic" className="input" value={values.topic} onChange={set("topic")}>
          <option value="">Choose a topic</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <Field id="ct-message" label="Message" error={errors.message}>
        <textarea id="ct-message" className="input" rows="5" value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={describe("message")} required />
      </Field>

      {/* Honeypot: hidden from people, bots tend to tick it */}
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} />

      {status === "failed" && (
        <p className="form-status form-status--error" role="alert">
          Your message couldn't be sent. Please try again, or email me at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"} <Send size={16} aria-hidden="true" />
      </button>
    </form>
  );
};

const Contact = () => (
  <Section id="contact" className="contact" labelledBy="contact-title">
    <div className="contact-grid">
      <div className="contact-info">
        <SectionHead
          id="contact-title"
          label="Contact"
          title={"Let's work together"}
          intro="Developer roles, projects, training or talks."
        />
        <ScrollReveal once>
          <ul className="contact-details">
            <li><Mail size={18} aria-hidden="true" /><span><span className="detail-label">Email</span><a href={`mailto:${site.email}`}>{site.email}</a></span></li>
            <li><Phone size={18} aria-hidden="true" /><span><span className="detail-label">Phone</span><a href={site.phoneHref}>{site.phone}</a></span></li>
            <li><MapPin size={18} aria-hidden="true" /><span><span className="detail-label">Location</span>{site.location}</span></li>
          </ul>
          <ul className="socials" aria-label="Social profiles">
            {socials.filter((s) => s.url).map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social">
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      <ScrollReveal once delay={100}>
        <ContactForm />
      </ScrollReveal>
    </div>
  </Section>
);

export default Contact;
