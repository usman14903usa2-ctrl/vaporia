"use client";

import { useState } from "react";
import { budgetBands, engagementTypes } from "@/lib/agency";
import { cx } from "@/lib/format";

const timelines = ["As soon as possible", "This quarter", "Next quarter", "Just exploring"];

const labelCls = "text-xs font-semibold uppercase tracking-[0.16em] text-slate-text";

function ChipGroup({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="mt-7">
      <legend className={labelCls}>{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={value === o}
            className={cx(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              value === o
                ? "border-navy bg-navy text-white"
                : "border-slate-line text-slate-text hover:border-navy/40 hover:text-navy",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    revenue: "",
    problem: "",
  });
  const [engagement, setEngagement] = useState(engagementTypes[0]);
  const [budget, setBudget] = useState(budgetBands[1]);
  const [timeline, setTimeline] = useState(timelines[1]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Enter a valid work email.";
    if (form.company.trim().length < 2) next.company = "Required.";
    if (form.problem.trim().length < 30)
      next.problem = "A few sentences about the problem gets you a much better first call.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-4xl border border-slate-line bg-paper-2 p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-flame/10 text-flame">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M4 12.5l5.5 5.5L20 7" />
          </svg>
        </span>
        <h2 className="mt-6 font-display text-2xl font-semibold text-navy">
          Thanks {form.name.split(" ")[0]} — that is with us.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-text">
          One of the four partners will reply within one working day, personally, with either a time
          for a call or an honest note about why we are not the right studio for this. We do not send
          a deck first.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-text">
          If it is urgent, call us on 07448 433049 — the number goes to a person, not a switchboard.
        </p>
      </div>
    );
  }

  const inputCls = (bad?: boolean) =>
    cx(
      "mt-2 w-full rounded-2xl border bg-paper px-4 py-3 text-sm text-navy placeholder:text-slate-text/50 focus:outline-none",
      bad ? "border-flame" : "border-slate-line focus:border-navy/40",
    );
  return (
    <form onSubmit={submit} noValidate className="rounded-4xl border border-slate-line bg-paper-2 p-8 sm:p-10">
      <h2 className="font-display text-2xl font-semibold text-navy">Tell us about the project</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-text">
        The more specific you are about the problem, the more useful the first call is. You do not need
        a brief — we would rather have the mess.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="e-name" className={labelCls}>
            Your name
          </label>
          <input id="e-name" value={form.name} onChange={set("name")} autoComplete="name" className={inputCls(Boolean(errors.name))} />
          {errors.name ? <p className="mt-1.5 text-xs text-flame">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="e-email" className={labelCls}>
            Work email
          </label>
          <input id="e-email" type="email" value={form.email} onChange={set("email")} autoComplete="email" className={inputCls(Boolean(errors.email))} />
          {errors.email ? <p className="mt-1.5 text-xs text-flame">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="e-company" className={labelCls}>
            Company
          </label>
          <input id="e-company" value={form.company} onChange={set("company")} autoComplete="organization" className={inputCls(Boolean(errors.company))} />
          {errors.company ? <p className="mt-1.5 text-xs text-flame">{errors.company}</p> : null}
        </div>
        <div>
          <label htmlFor="e-website" className={labelCls}>
            Current store URL
          </label>
          <input id="e-website" value={form.website} onChange={set("website")} placeholder="https://" className={inputCls()} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="e-revenue" className={labelCls}>
            Approximate annual revenue (optional)
          </label>
          <input id="e-revenue" value={form.revenue} onChange={set("revenue")} placeholder="It helps us size the opportunity honestly" className={inputCls()} />
        </div>
      </div>

      <ChipGroup legend="What do you need?" options={engagementTypes} value={engagement} onChange={setEngagement} />
      <ChipGroup legend="Budget" options={budgetBands} value={budget} onChange={setBudget} />
      <ChipGroup legend="When would you start?" options={timelines} value={timeline} onChange={setTimeline} />

      <div className="mt-7">
        <label htmlFor="e-problem" className={labelCls}>
          What is not working?
        </label>
        <textarea
          id="e-problem"
          rows={6}
          value={form.problem}
          onChange={set("problem")}
          placeholder="For example: traffic is up 40% year on year but revenue is flat, and we cannot work out where it is going."
          className={inputCls(Boolean(errors.problem))}
        />
        {errors.problem ? <p className="mt-1.5 text-xs text-flame">{errors.problem}</p> : null}
      </div>

      <button
        type="submit"
        className="mt-8 w-full rounded-full bg-flame px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
      >
        Send enquiry
      </button>

      <p className="mt-6 text-xs leading-relaxed text-slate-text">
        A partner replies within one working day. We do not add enquiries to a mailing list, and we do
        not send a deck before we have spoken to you.
      </p>
    </form>
  );
}
