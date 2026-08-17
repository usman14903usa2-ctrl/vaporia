"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";
import { cx } from "@/lib/format";

type Answers = {
  usage: string;
  draw: string;
  effort: string;
  budget: string;
};

const questions: {
  key: keyof Answers;
  title: string;
  help: string;
  options: { value: string; label: string; detail: string }[];
}[] = [
  {
    key: "usage",
    title: "How much do you currently smoke or vape?",
    help: "This decides your nicotine strength, which is the single most important answer here.",
    options: [
      { value: "heavy", label: "20 a day or more", detail: "You will want 20mg nicotine salt." },
      { value: "medium", label: "10 to 20 a day", detail: "10mg to 20mg salt, depending on the day." },
      { value: "light", label: "Under 10 a day", detail: "10mg salt, or 6mg freebase." },
      { value: "switching", label: "I already vape", detail: "You know your strength — we will focus on hardware." },
    ],
  },
  {
    key: "draw",
    title: "What kind of draw do you want?",
    help: "Cigarettes are mouth-to-lung. Most large, cloudy devices are not.",
    options: [
      { value: "mtl", label: "Tight, like a cigarette", detail: "Mouth-to-lung. Small devices, higher-ohm coils." },
      { value: "rdl", label: "Somewhere in between", detail: "Restricted direct-lung. A bit more air, a bit more vapour." },
      { value: "dtl", label: "Airy, with big clouds", detail: "Direct-to-lung. Sub-ohm tanks and higher power." },
      { value: "unsure", label: "I have no idea", detail: "We will start you tight — it is easier to loosen later." },
    ],
  },
  {
    key: "effort",
    title: "How much fiddling are you up for?",
    help: "There is no wrong answer. Plenty of long-term vapers never touch a setting.",
    options: [
      { value: "none", label: "None at all", detail: "Prefilled and disposable. Open it and go." },
      { value: "little", label: "Refilling is fine", detail: "A pod system. Fill it, swap a pod every fortnight." },
      { value: "some", label: "I like buttons and settings", detail: "A regulated mod with wattage control." },
      { value: "lots", label: "Give me a screwdriver", detail: "Rebuildables. You will be building your own coils." },
    ],
  },
  {
    key: "budget",
    title: "What are you happy to spend up front?",
    help: "Running cost matters more than the device price, but we will respect the number.",
    options: [
      { value: "low", label: "Under £15", detail: "Disposables and entry-level pens." },
      { value: "mid", label: "£15 to £45", detail: "The sweet spot. Most good pod systems live here." },
      { value: "high", label: "£45 to £90", detail: "Advanced pods and single-cell mods." },
      { value: "top", label: "£90 or more", detail: "Full sub-ohm setups and bundles." },
    ],
  },
];

function recommend(a: Answers) {
  const scored = products.map((p) => {
    let score = 0;

    if (a.effort === "none") score += p.category === "disposables" ? 6 : 0;
    if (a.effort === "little") score += p.subcategory === "pod-systems" || p.subcategory === "starter-kits" ? 6 : 0;
    if (a.effort === "some") score += p.subcategory === "box-mods" || p.subcategory === "pod-systems" ? 5 : 0;
    if (a.effort === "lots") score += p.subcategory === "rba-rda" || p.subcategory === "box-mods" ? 6 : 0;

    if (a.draw === "mtl") score += /MTL|Pod|Pen|1\.2Ω|1\.0Ω/i.test(`${p.name} ${p.short}`) ? 3 : 0;
    if (a.draw === "dtl") score += p.subcategory === "box-mods" || p.subcategory === "tanks" ? 3 : 0;

    if (a.usage === "heavy") score += /20mg|salt|pod/i.test(`${p.name} ${p.short}`) ? 2 : 0;
    if (a.usage === "switching") score += p.badges.includes("Staff pick") ? 2 : 0;

    const caps: Record<string, number> = { low: 15, mid: 45, high: 90, top: 1000 };
    const floors: Record<string, number> = { low: 0, mid: 12, high: 40, top: 70 };
    if (p.price <= caps[a.budget] && p.price >= floors[a.budget]) score += 4;
    else score -= 3;

    score += p.rating - 4;
    if (p.badges.includes("Best for beginners") && a.effort !== "lots") score += 2;

    return { p, score };
  });

  return scored.sort((x, y) => y.score - x.score).slice(0, 3).map((s) => s.p);
}

const strengthAdvice: Record<string, string> = {
  heavy:
    "Start at 20mg nicotine salt. It is the strongest available in the UK and it is what a pack-a-day smoker needs for the first month. You can step down later — that part is easy.",
  medium:
    "Start at 20mg salt for the first fortnight, then move to 10mg once cravings become intermittent rather than constant.",
  light:
    "10mg salt in a pod, or 6mg freebase if you go for a sub-ohm device. Starting too high will make you feel lightheaded.",
  switching:
    "You already know your strength. If you are stepping down, drop one level and hold it for at least two weeks before going lower.",
};

export function ProductFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});

  const done = step >= questions.length;
  const q = questions[Math.min(step, questions.length - 1)];

  const choose = (value: string) => {
    setAnswers((a) => ({ ...a, [q.key]: value }));
    setStep((s) => s + 1);
  };

  if (done) {
    const full = answers as Answers;
    const picks = recommend(full);
    return (
      <div>
        <div className="rounded-3xl border border-mint/30 bg-mint/[0.06] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Your result</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-cloud">
            Here is what we would put in your basket.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            {strengthAdvice[full.usage]}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Based on the draw and setup you described, these three are the closest fit in your budget.
            If none of them feels right, our advisors will happily talk it through — that is genuinely
            what they are there for.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setStep(0);
              }}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud transition-colors hover:bg-white/5"
            >
              Start again
            </button>
            <Link
              href="/contact"
              className="rounded-full bg-cloud px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white"
            >
              Ask an advisor instead
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 flex items-center gap-3">
        {questions.map((item, i) => (
          <span
            key={item.key}
            className={cx(
              "h-1 flex-1 rounded-full transition-colors",
              i < step ? "bg-violet" : i === step ? "bg-violet/50" : "bg-white/8",
            )}
          />
        ))}
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">
        Question {step + 1} of {questions.length}
      </p>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
        {q.title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{q.help}</p>

      <div className="mt-8 space-y-3">
        {q.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => choose(opt.value)}
            className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-surface p-5 text-left transition-all hover:-translate-y-0.5 hover:border-violet/50"
          >
            <span className="flex-1">
              <span className="block font-medium text-cloud">{opt.label}</span>
              <span className="mt-1 block text-sm text-muted">{opt.detail}</span>
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0 text-dim transition-all group-hover:translate-x-1 group-hover:text-violet-soft" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        ))}
      </div>

      {step > 0 ? (
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          className="mt-6 text-sm text-muted hover:text-cloud"
        >
          ← Back
        </button>
      ) : null}
    </div>
  );
}
