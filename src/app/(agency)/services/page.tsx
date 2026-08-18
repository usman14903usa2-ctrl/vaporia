import type { Metadata } from "next";
import Link from "next/link";
import {
  agency,
  agencyFaqs,
  agencyProcess,
  agencyReviews,
  agencyStats,
  caseStudies,
  clientLogos,
  services,
} from "@/lib/agency";
import {
  AAvatar,
  AButton,
  ACard,
  AEyebrow,
  AHeading,
  ASection,
  AServiceIcon,
  AStars,
  AStat,
  CaseArt,
} from "@/components/agency/Ui";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "eCommerce design & build studio",
  description:
    "We build eCommerce stores — and run one ourselves. Storefront builds, replatforms that keep their SEO, and conversion programmes with statistics you can defend.",
};

export default function ServicesHome() {
  const featured = caseStudies.slice(0, 3);

  return (
    <>
      {/* -------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden border-b border-slate-line bg-paper-2">
        <div className="pointer-events-none absolute -right-52 -top-52 h-[42rem] w-[42rem] rounded-full bg-flame/10 blur-[130px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-indigo/10 blur-[120px]" aria-hidden="true" />
        <div className="container-x relative grid gap-14 py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-line bg-paper px-3.5 py-1.5 text-xs font-medium text-slate-text">
              <span className="h-1.5 w-1.5 rounded-full bg-flame" />
              Taking on two projects for Q4 2026
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              We build eCommerce stores
              <span className="block text-flame">that outsell the one you have.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-text">
              {agency.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <AButton href="/services/contact" size="lg" variant="flame">
                Start a project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </AButton>
              <AButton href="/services/work" size="lg" variant="outline">
                See our work
              </AButton>
            </div>
            <p className="mt-7 text-sm text-slate-text">
              Or start with a{" "}
              <Link href="/services/pricing" className="font-semibold text-navy underline decoration-flame/40 underline-offset-4 hover:decoration-flame">
                £6,500 two-week diagnostic
              </Link>{" "}
              — a written, evidenced view of what is costing you conversion, with no obligation to buy
              anything else.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-4xl border border-slate-line shadow-[0_50px_120px_-50px_rgba(11,16,32,0.5)]">
              <CaseArt hue={12} className="aspect-4/3 w-full" />
            </div>
            <div className="absolute -bottom-6 -left-4 w-56 rounded-2xl border border-slate-line bg-paper-2 p-5 shadow-[0_24px_60px_-30px_rgba(11,16,32,0.4)] sm:-left-8">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-text">Median at 6 months</p>
              <p className="mt-1 font-display text-3xl font-semibold text-navy">+38%</p>
              <p className="mt-1 text-xs text-slate-text">conversion rate, across 62 builds</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- logos */}
      <section className="overflow-hidden border-b border-slate-line bg-paper py-10">
        <p className="container-x mb-7 text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-text">
          Trusted by independent brands doing £1m – £40m
        </p>
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee gap-14 whitespace-nowrap pr-14">
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <span key={`${logo}-${i}`} className="font-display text-xl font-semibold text-navy/25">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- stats */}
      <ASection tone="white">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {agencyStats.map((s) => (
            <AStat key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </ASection>

      {/* ------------------------------------------------------------ why us */}
      <ASection>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <AEyebrow>Why us</AEyebrow>
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl">
              We are the only agency you will meet with its own P&amp;L on the line.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-text">
              Most agencies advise on ecommerce. We do it — vapepuffs.co.uk is ours, it turns over
              eight figures, and every pattern in our playbook was tested there before it reached a
              client roadmap.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-text">
              That has an unglamorous consequence: when we say a fashionable idea does not work, we can
              usually show you the test where it did not work for us. It has cost us at least two
              pitches. We would still rather have the argument up front.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <AButton href="/services/process">How we work</AButton>
              <AButton href="/" variant="outline">
                Look at our store
              </AButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "You own everything", d: "Your repository, your organisation, from the first commit. No proprietary framework, no licence, nothing that traps you." },
              { t: "Fixed price, fixed scope", d: "Written in enough detail to be argued about. Changes go through a written change order with a number on it." },
              { t: "The people you meet do the work", d: "We are eleven and run one to two projects at a time. There is no delivery team you have not been introduced to." },
              { t: "We report the losses", d: "Two thirds of experiments fail. Our quarterly readouts include those, with the numbers attached." },
              { t: "Your engineers on the PRs", d: "From sprint one. We would rather transfer knowledge than manufacture dependency." },
              { t: "Phases are terminable", d: "Two weeks' notice, and you keep everything produced to that point. It has happened twice in six years." },
            ].map((c) => (
              <ACard key={c.t} className="p-6" hover>
                <h3 className="font-display text-base font-semibold text-navy">{c.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-text">{c.d}</p>
              </ACard>
            ))}
          </div>
        </div>
      </ASection>

      {/* ----------------------------------------------------------- services */}
      <ASection tone="white">
        <AHeading
          eyebrow="What we do"
          title="Six services, and we will talk you out of the wrong one"
          lead="Most stores under £5m do not need a headless replatform. We would rather tell you that in the first call than eighteen weeks into a build."
          action={<AButton href="/services/contact" variant="outline">Discuss a project</AButton>}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-3xl border border-slate-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:bg-paper-2 hover:shadow-[0_24px_60px_-30px_rgba(11,16,32,0.3)]"
            >
              <AServiceIcon name={service.icon} />
              <h3 className="mt-5 font-display text-xl font-semibold text-navy">{service.title}</h3>
              <p className="mt-1.5 text-sm font-medium text-flame">{service.tagline}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-text">{service.description}</p>
              <dl className="mt-6 flex gap-6 border-t border-slate-line pt-5 text-sm">
                <div>
                  <dt className="text-xs text-slate-text">From</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{service.from}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-text">Timeline</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{service.timeline}</dd>
                </div>
              </dl>
            </Link>
          ))}
        </div>
      </ASection>

      {/* --------------------------------------------------------------- work */}
      <ASection>
        <AHeading
          eyebrow="Selected work"
          title="Six years, sixty-two storefronts"
          lead="Every number on these pages came from the client's own analytics, and every client has approved the write-up."
          action={<AButton href="/services/work" variant="outline">All case studies</AButton>}
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((study) => (
            <Link
              key={study.slug}
              href={`/services/work/${study.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-line bg-paper-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-35px_rgba(11,16,32,0.4)]"
            >
              <CaseArt hue={study.hue} className="aspect-16/10 w-full" />
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">
                  {study.client}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-navy">
                  {study.headline}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-text">{study.summary}</p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-line pt-5">
                  {study.results.slice(0, 2).map((r) => (
                    <div key={r.label}>
                      <dt className="sr-only">{r.label}</dt>
                      <dd>
                        <span className="block font-display text-xl font-semibold text-navy">{r.value}</span>
                        <span className="mt-0.5 block text-xs text-slate-text">{r.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Link>
          ))}
        </div>
      </ASection>

      {/* ------------------------------------------------------------ process */}
      <ASection tone="navy">
        <AHeading
          eyebrow="How it goes"
          title="Five phases, and you can stop after any of them"
          lead="Each phase is separately scoped, separately priced and separately terminable with two weeks' notice. You keep everything produced up to that point."
          tone="light"
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {agencyProcess.map((phase) => (
            <li key={phase.phase} className="rounded-3xl border border-white/12 bg-white/[0.04] p-6">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm text-flame">{phase.phase}</span>
                <span className="text-xs text-white/50">{phase.duration}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{phase.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{phase.body}</p>
              <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                {phase.outputs.map((o) => (
                  <li key={o} className="text-xs text-white/55">
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <AButton href="/services/process" variant="light">
            The process in detail
          </AButton>
          <AButton href="/services/pricing" variant="outline" className="border-white/25 text-white hover:border-white/60 hover:bg-white/5">
            See pricing
          </AButton>
        </div>
      </ASection>

      {/* ------------------------------------------------------------ reviews */}
      <ASection tone="white">
        <AHeading
          eyebrow="Client reviews"
          title="What they said afterwards"
          lead="Including the four-star one, which is about a project where two of our first four experiments lost."
          action={<AButton href="/services/reviews" variant="outline">All reviews</AButton>}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {agencyReviews.slice(0, 3).map((r) => (
            <ACard key={r.author} className="flex flex-col p-7" hover>
              <AStars rating={r.rating} />
              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-slate-text">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-line pt-5">
                <AAvatar initials={r.initials} hue={r.hue} size={40} />
                <div>
                  <div className="text-sm font-medium text-navy">{r.author}</div>
                  <div className="text-xs text-slate-text">
                    {r.role}, {r.company}
                  </div>
                </div>
              </figcaption>
            </ACard>
          ))}
        </div>
      </ASection>

      {/* ---------------------------------------------------------------- faq */}
      <ASection>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <AEyebrow tone="indigo">Questions</AEyebrow>
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl">
              The eight we get asked in every first call
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-text">
              If yours is not here, ask it on the call. We would rather answer an awkward question at
              stage one than discover the mismatch at stage four.
            </p>
            <AButton href="/services/contact" className="mt-8">
              Book a call
            </AButton>
          </div>
          <Accordion items={agencyFaqs} defaultOpen={0} theme="light" />
        </div>
      </ASection>

      {/* ----------------------------------------------------------------- cta */}
      <section className="border-t border-slate-line bg-navy">
        <div className="container-x py-20 text-center sm:py-28">
          <AEyebrow tone="light">Next step</AEyebrow>
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Tell us what is not working. We will tell you whether we can fix it.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65">
            A first call is thirty minutes, costs nothing, and about a third of them end with us
            saying you do not need us yet. That is a fine outcome — we would rather be the agency you
            come back to in eighteen months than the one you regret hiring today.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <AButton href="/services/contact" variant="flame" size="lg">
              Get in touch
            </AButton>
            <AButton href="/services/work" variant="outline" size="lg" className="border-white/25 text-white hover:border-white/60 hover:bg-white/5">
              Read a case study first
            </AButton>
          </div>
          <p className="mt-8 text-sm text-white/45">
            {agency.email} · {agency.phone}
          </p>
        </div>
      </section>
    </>
  );
}
