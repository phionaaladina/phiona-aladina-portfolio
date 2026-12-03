import React, { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import "../styles/NewsletterSignup.css";

// Signups are sent through Web3Forms (same key as the contact form), so each
// one arrives by email. Swap this for a mailing-list service when ready.
const ACCESS_KEY = "6ab40fdb-2ef6-41fe-b022-d867a4200617";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setState("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          email,
          subject: "Newsletter signup: Tech. Life. Growth.",
          message: `New newsletter signup: ${email}`,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="nl">
      <div className="nl-copy">
        <p className="nl-kicker">Tech. Life. Growth.</p>
        <h3 className="nl-title">One tool, one lesson, one learner win, every fortnight.</h3>
      </div>

      {state === "done" ? (
        <p className="nl-done" role="status">
          <CheckCircle size={18} /> You're on the list. Thank you!
        </p>
      ) : (
        <form className="nl-form" onSubmit={handleSubmit}>
          <label htmlFor="nl-email" className="visually-hidden">Email address</label>
          <input
            id="nl-email"
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="nl-input"
            autoComplete="email"
          />
          <button type="submit" className="nl-btn" disabled={state === "sending"}>
            {state === "sending" ? "Joining…" : "Join"} <ArrowRight size={16} />
          </button>
          {state === "error" && (
            <p className="nl-error" role="alert">Something went wrong. Please try again.</p>
          )}
        </form>
      )}
    </div>
  );
};

export default NewsletterSignup;
