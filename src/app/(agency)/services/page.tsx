import type { Metadata } from "next";
import Link from "next/link";
import { agency, agencyFaqs, agencyProcess, howWeWork, services } from "@/lib/agency";
import {
  AButton,
  ACard,
  AEyebrow,
  AHeading,
  ASection,
  AServiceIcon,
} from "@/components/agency/Ui";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "eCommerce design & build studio",
  description:
    "We design and build eCommerce stores — storefront builds, replatforming, conversion work and retention programmes. Fixed scope, fixed price, and you own the code.",
};

export default function ServicesHome() {
  return (
    <>
      {/* -------------------------------------------------------------- hero */}
      <section className="border-b border-slate-line bg-paper-2">
        <div className="container-x grid gap-14 py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-24">
          <div>
            <AEyebrow>VapePuffs Commerce Studio</AEyebrow>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.03] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              We build eCommerce stores.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-text">{agency.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <AButton href="/services/contact" size="lg" variant="flame">
                Start a conversation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </AButton>
              <AButton href="/services/process" size="lg" variant="outline">
                How we work
              </AButton>
            </div>
            <p className="mt-7 text-sm text-slate-text">
              Not ready for a build? Start with a{" "}
              <Link
                href="/services/pricing"
                className="font-semibold text-navy underline decoration-flame/40 underline-offset-4 hover:decoration-flame"
              >
                two-week diagnostic
              </Link>{" "}
              — a written view of what is costing you conversion, with no obligation to buy anything
              else.
            </p>
          </div>

          <ul className="grid gap-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-line bg-paper px-6 py-4 transition-colors hover:border-navy/30 hover:bg-paper-2"
                >
                  <span>
                    <span className="block font-display text-base font-semibold text-navy">
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-text">{s.tagline}</span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0 text-slate-text transition-transform group-hover:translate-x-1" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ why us */}
      <ASection>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <AEyebrow>How we work</AEyebrow>
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl">
              We run a store ourselves, which shapes how we build them.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-text">
              vapepuffs.co.uk is ours. It is designed, built and maintained by the same people who
              would work on your project, which means we live with the same trade-offs we would ask
              you to make.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-text">
              The practical effect is that we would rather have an awkward conversation about scope
              at the start than discover the mismatch halfway through a build.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <AButton href="/services/process">Our process</AButton>
              <AButton href="/" variant="outline">
                Look at our store
              </AButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {howWeWork.map((c) => (
              <ACard key={c.title} className="p-6" hover>
                <h3 className="font-display text-base font-semibold text-navy">{c.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-text">{c.body}</p>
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
          lead="Plenty of stores do not need a replatform. We would rather tell you that on the first call than eighteen weeks into a build."
          action={
            <AButton href="/services/contact" variant="outline">
              Discuss a project
            </AButton>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-3xl border border-slate-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:bg-paper-2"
            >
              <AServiceIcon name={service.icon} />
              <h3 className="mt-5 font-display text-xl font-semibold text-navy">{service.title}</h3>
              <p className="mt-1.5 text-sm font-medium text-flame">{service.tagline}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-text">
                {service.description}
              </p>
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

      {/* ------------------------------------------------------------ process */}
      <ASection tone="navy">
        <AHeading
          eyebrow="How it goes"
          title="Five phases, and you can stop after any of them"
          lead="Each phase is separately scoped, separately priced and separately terminable at two weeks' notice. You keep everything produced up to that point."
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
          <AButton
            href="/services/pricing"
            variant="outline"
            className="border-white/25 text-white hover:border-white/60 hover:bg-white/5"
          >
            See pricing
          </AButton>
        </div>
      </ASection>

      {/* ---------------------------------------------------------------- faq */}
      <ASection tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <AEyebrow tone="indigo">Questions</AEyebrow>
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-4xl">
              The ones we get asked in every first call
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
            A first call is thirty minutes and costs nothing. Some of them end with us saying you do
            not need us yet, which is a perfectly good outcome.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <AButton href="/services/contact" variant="flame" size="lg">
              Get in touch
            </AButton>
            <AButton
              href="/services/pricing"
              variant="outline"
              size="lg"
              className="border-white/25 text-white hover:border-white/60 hover:bg-white/5"
            >
              See pricing first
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
