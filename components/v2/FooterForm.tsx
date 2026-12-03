"use client";

/** The footer's two-field enquiry: name and email, sent through /api/contact. */
import { useState } from "react";
import { EMAIL_PATTERN } from "@/lib/contact";

export default function FooterForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  return (
    <form
      className="v2-ff"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const name = String(f.get("name") || "").trim();
        const email = String(f.get("email") || "").trim();
        if (!name) return (setState("error"), setError("Enter your name."));
        if (!EMAIL_PATTERN.test(email)) return (setState("error"), setError("Enter an email like name@company.com."));
        setState("sending");
        try {
          const r = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              email,
              topic: "call",
              message: "Asked to start a conversation from the website footer.",
              _honey: f.get("_honey"),
            }),
          });
          if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Something went wrong.");
          setState("sent");
        } catch (err) {
          setState("error");
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      }}
    >
      {state === "sent" ? (
        <p className="v2-ff__done">Thanks. A person from Logic &amp; Loop will write to you within one working day.</p>
      ) : (
        <>
          <label className="sr-only" htmlFor="ff-name">Your name</label>
          <input id="ff-name" name="name" placeholder="Your name" autoComplete="name" maxLength={120} />
          <label className="sr-only" htmlFor="ff-email">Your email</label>
          <input id="ff-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={254} />
          <input className="v2-ff__honey" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="v2-ab v2-ab--light" disabled={state === "sending"}>
            <span className="v2-ab__label">{state === "sending" ? "Sending…" : "Start a conversation"}</span>
            <span className="v2-ab__go" aria-hidden="true">→</span>
          </button>
          {state === "error" && <p className="v2-ff__err" role="alert">{error}</p>}
          <p className="v2-ff__note">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            <span>We reply within <b>one working day</b>. No spam, ever.</span>
          </p>
        </>
      )}
    </form>
  );
}
