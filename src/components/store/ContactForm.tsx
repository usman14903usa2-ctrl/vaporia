"use client";

import { useState } from "react";
import { cx } from "@/lib/format";

const topics = [
  "Where is my order?",
  "Product advice before I buy",
  "Something arrived faulty",
  "Return or refund",
  "Age verification",
  "Wholesale enquiry",
  "Something else",
];

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", order: "", message: "" });
  const [topic, setTopic] = useState(topics[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Tell us what to call you.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 15) next.message = "A little more detail helps us answer first time.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-mint/30 bg-mint/[0.06] p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint/20 text-mint">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M4 12.5l5.5 5.5L20 7" />
          </svg>
        </span>
        <h2 className="mt-5 font-display text-xl font-semibold text-cloud">Message sent</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thanks {form.name.split(" ")[0]}. We reply within one working hour between 09:00 and 18:00,
          Monday to Friday — usually much faster. Anything sent over a weekend gets picked up first
          thing Monday.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setForm({ name: "", email: "", order: "", message: "" });
          }}
          className="mt-6 text-sm font-semibold text-violet-soft hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  const inputCls = (bad?: boolean) =>
    cx(
      "mt-2 w-full rounded-2xl border bg-surface-2 px-4 py-3 text-sm text-cloud placeholder:text-dim focus:outline-none",
      bad ? "border-rose" : "border-line focus:border-violet/60",
    );
  const labelCls = "text-xs font-semibold uppercase tracking-[0.16em] text-dim";

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-surface p-8">
      <h2 className="font-display text-xl font-semibold text-cloud">Send us a message</h2>
      <p className="mt-2 text-sm text-muted">
        A real person reads every one of these. We do not use a ticket bot.
      </p>

      <fieldset className="mt-7">
        <legend className={labelCls}>What is it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              aria-pressed={topic === t}
              className={cx(
                "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                topic === t
                  ? "border-violet bg-violet/15 text-cloud"
                  : "border-line text-muted hover:border-violet/50 hover:text-cloud",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelCls}>
            Your name
          </label>
          <input id="c-name" value={form.name} onChange={set("name")} autoComplete="name" className={inputCls(Boolean(errors.name))} />
          {errors.name ? <p className="mt-1.5 text-xs text-rose">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="c-email" className={labelCls}>
            Email
          </label>
          <input id="c-email" type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@example.com" className={inputCls(Boolean(errors.email))} />
          {errors.email ? <p className="mt-1.5 text-xs text-rose">{errors.email}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-order" className={labelCls}>
            Order number (optional)
          </label>
          <input id="c-order" value={form.order} onChange={set("order")} placeholder="VP-123456" className={inputCls()} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className={labelCls}>
            Message
          </label>
          <textarea
            id="c-message"
            rows={5}
            value={form.message}
            onChange={set("message")}
            placeholder="If it is a hardware fault, tell us what happens and when — that usually saves a round trip."
            className={inputCls(Boolean(errors.message))}
          />
          {errors.message ? <p className="mt-1.5 text-xs text-rose">{errors.message}</p> : null}
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-10"
      >
        Send message
      </button>

      <p className="mt-5 text-xs leading-relaxed text-dim">
        We use what you send here only to answer you. It is not added to any marketing list.
      </p>
    </form>
  );
}
