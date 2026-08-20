"use client";

import { useState } from "react";

export function NewsletterForm({ variant = "footer" }: { variant?: "footer" | "panel" }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("That does not look like an email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <p className={variant === "panel" ? "mt-6 text-sm text-mint" : "mt-6 text-sm text-mint"}>
        Thanks — check your inbox for a confirmation link. We send one email a fortnight and never
        share your address.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className={variant === "panel" ? "mt-6" : "mt-6"} noValidate>
      <label htmlFor={`nl-${variant}`} className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">
        New arrivals &amp; restocks
      </label>
      <div className="mt-3 flex gap-2">
        <input
          id={`nl-${variant}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
          aria-describedby={error ? `nl-err-${variant}` : undefined}
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-cloud px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-cloud/85"
        >
          Join
        </button>
      </div>
      {error ? (
        <p id={`nl-err-${variant}`} className="mt-2 text-sm text-rose">
          {error}
        </p>
      ) : (
        <p className="mt-2 text-xs text-dim">
          One email a fortnight. Unsubscribe in a click. You must be 18 or over.
        </p>
      )}
    </form>
  );
}
