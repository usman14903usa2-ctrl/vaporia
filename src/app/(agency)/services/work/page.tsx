import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/lib/agency";
import { AButton, AHero, ASection, CaseArt } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "Six case studies from VapePuffs Commerce Studio — subscription rebuilds, zero-loss replatforms, B2B portals and brand work, with numbers from the clients' own analytics.",
};

export default function WorkPage() {
  return (
    <>
      <AHero
        eyebrow="Selected work"
        title="Six years, sixty-two storefronts, six stories."
        lead="Every figure on these pages came out of the client's own analytics rather than ours, and every write-up has been approved by the client before publication."
        trail={[{ label: "Studio", href: "/services" }, { label: "Our work" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            Start a project
          </AButton>
          <AButton href="/services/clients" variant="outline">
            Who we work with
          </AButton>
        </div>
      </AHero>

      <ASection>
        <div className="space-y-8">
          {caseStudies.map((study, i) => (
            <Link
              key={study.slug}
              href={`/services/work/${study.slug}`}
              className={`group grid overflow-hidden rounded-4xl border border-slate-line bg-paper-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_36px_80px_-40px_rgba(11,16,32,0.4)] lg:grid-cols-2 ${
                i % 2 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <CaseArt hue={study.hue} className="aspect-16/10 w-full lg:aspect-auto lg:h-full lg:min-h-[22rem]" />
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold uppercase tracking-[0.18em] text-flame">
                    {study.client}
                  </span>
                  <span className="text-slate-text">·</span>
                  <span className="text-slate-text">{study.sector}</span>
                  <span className="text-slate-text">·</span>
                  <span className="text-slate-text">{study.year}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-navy sm:text-3xl">
                  {study.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-text">{study.summary}</p>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-line pt-6 sm:grid-cols-4">
                  {study.results.map((r) => (
                    <div key={r.label}>
                      <dt className="sr-only">{r.label}</dt>
                      <dd>
                        <span className="block font-display text-xl font-semibold text-navy">{r.value}</span>
                        <span className="mt-1 block text-xs leading-snug text-slate-text">{r.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-transform group-hover:translate-x-1">
                  Read the case study
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </ASection>

      <section className="border-t border-slate-line bg-navy">
        <div className="container-x py-20 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Your store could be the seventh one on this page.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65">
            Tell us what is not working. Thirty minutes, no deck, no obligation.
          </p>
          <AButton href="/services/contact" variant="flame" size="lg" className="mt-9">
            Get in touch
          </AButton>
        </div>
      </section>
    </>
  );
}
