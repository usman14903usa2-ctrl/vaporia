"use client";

import { useState } from "react";
import { cx } from "@/lib/format";

const sources = ["A job board", "Someone who works here", "Our website", "Social media", "Somewhere else"];

export function JobApplyForm({ jobTitle }: { jobTitle: string }) {
  const [form, setForm] = useState({ name: "", email: "", link: "", why: "", adjustments: "" });
  const [source, setSource] = useState(sources[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.link.trim().length < 4) next.link = "A CV link, LinkedIn or portfolio URL.";
    if (form.why.trim().length < 20) next.why = "Three honest sentences is plenty — but we do need them.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-mint/30 bg-mint/[0.06] p-8">
        <h3 className="font-display text-xl font-semibold text-cloud">Application received</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Thanks {form.name.split(" ")[0]}. A person — not a filter — will read your application for{" "}
          {jobTitle} within five working days, and you will get a reply either way.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          If you told us about an adjustment you need, the hiring manager will pick that up before the
          first call rather than making you raise it again.
        </p>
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="a-name" className={labelCls}>
            Your name
          </label>
          <input id="a-name" value={form.name} onChange={set("name")} autoComplete="name" className={inputCls(Boolean(errors.name))} />
          {errors.name ? <p className="mt-1.5 text-xs text-rose">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="a-email" className={labelCls}>
            Email
          </label>
          <input id="a-email" type="email" value={form.email} onChange={set("email")} autoComplete="email" className={inputCls(Boolean(errors.email))} />
          {errors.email ? <p className="mt-1.5 text-xs text-rose">{errors.email}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="a-link" className={labelCls}>
            CV, LinkedIn or portfolio link
          </label>
          <input id="a-link" value={form.link} onChange={set("link")} placeholder="https://" className={inputCls(Boolean(errors.link))} />
          {errors.link ? <p className="mt-1.5 text-xs text-rose">{errors.link}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="a-why" className={labelCls}>
            Why this role?
          </label>
          <textarea
            id="a-why"
            rows={4}
            value={form.why}
            onChange={set("why")}
            placeholder="Three sentences is plenty. What draws you to it, and what would you want to change first?"
            className={inputCls(Boolean(errors.why))}
          />
          {errors.why ? <p className="mt-1.5 text-xs text-rose">{errors.why}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="a-adj" className={labelCls}>
            Adjustments you need (optional)
          </label>
          <textarea
            id="a-adj"
            rows={2}
            value={form.adjustments}
            onChange={set("adjustments")}
            placeholder="Anything that would make the process work better for you. It will not count against you."
            className={inputCls()}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelCls}>How did you hear about us?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sources.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSource(s)}
              aria-pressed={source === s}
              className={cx(
                "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                source === s
                  ? "border-violet bg-violet/15 text-cloud"
                  : "border-line text-muted hover:border-violet/50 hover:text-cloud",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-7 w-full rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-10"
      >
        Submit application
      </button>

      <p className="mt-5 text-xs leading-relaxed text-dim">
        We keep unsuccessful applications for six months so we can come back to you if something
        closer opens up. Tell us if you would rather we did not.
      </p>
    </form>
  );
}
