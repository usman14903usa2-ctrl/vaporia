import type { Metadata } from "next";
import Link from "next/link";
import { agencyStats, agencyTeam, caseStudies, clientLogos } from "@/lib/agency";
import { AAvatar, AButton, ACard, AHero, AHeading, ASection, AStat, CaseArt } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "The brands VapePuffs Commerce Studio works with — independent retailers doing £1m to £40m, across coffee, outdoor, fragrance, industrial B2B and homeware.",
};

const fitCriteria = {
  good: [
    "Independent brands doing £1m – £40m a year, where a 10% conversion lift is a real number",
    "Consumable or repeat-purchase categories, where retention is the whole business",
    "Teams with at least one technical person who wants to own the thing afterwards",
    "Businesses that have been trading long enough to have data worth analysing",
    "Anyone who has been burned by an agency that would not let them see the repository",
  ],
  bad: [
    "Pre-launch brands with no traffic. There is nothing to diagnose and we would be guessing.",
    "Anyone who wants a Shopify theme installed. That is a two-week job and we are the wrong price.",
    "Marketplaces and multi-vendor platforms. Different discipline, and we would be learning on your money.",
    "Projects where the brief is a fixed feature list rather than a problem. We will push back and you will resent it.",
    "Anyone needing it live in six weeks. We would have to lie to say yes.",
  ],
};

export default function ClientsPage() {
  return (
    <>
      <AHero
        eyebrow="Clients"
        title="Who we work with, and who we turn away."
        lead="Sixty-two storefronts since 2019, mostly for independent brands between £1m and £40m. We run one to two projects at a time, which means saying no far more often than yes."
        trail={[{ label: "Studio", href: "/services" }, { label: "Clients" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            See if we are a fit
          </AButton>
          <AButton href="/services/reviews" variant="outline">
            Read client reviews
          </AButton>
        </div>
      </AHero>

      <ASection tone="white">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {agencyStats.map((s) => (
            <AStat key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </ASection>

      <ASection>
        <AHeading
          eyebrow="The roster"
          title="Brands we have built for"
          lead="A selection. Some clients prefer not to be named, which we respect and which is why this list is shorter than sixty-two."
          align="center"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {clientLogos.map((logo) => (
            <div
              key={logo}
              className="flex h-24 items-center justify-center rounded-2xl border border-slate-line bg-paper-2 px-5 text-center font-display text-lg font-semibold text-navy/35 transition-colors hover:text-navy/70"
            >
              {logo}
            </div>
          ))}
        </div>
      </ASection>

      <ASection tone="white">
        <AHeading
          eyebrow="Featured"
          title="Six of them in detail"
          action={<AButton href="/services/work" variant="outline">All case studies</AButton>}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/services/work/${study.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:bg-paper-2 hover:shadow-[0_30px_70px_-35px_rgba(11,16,32,0.4)]"
            >
              <CaseArt hue={study.hue} className="aspect-16/10 w-full" />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">
                  {study.client}
                </p>
                <p className="mt-1 text-xs text-slate-text">{study.sector}</p>
                <h3 className="mt-3 font-display text-base font-semibold leading-snug text-navy">
                  {study.headline}
                </h3>
                <p className="mt-auto pt-5 text-sm font-semibold text-navy">
                  {study.results[0].value}{" "}
                  <span className="font-normal text-slate-text">{study.results[0].label.toLowerCase()}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </ASection>

      <ASection>
        <AHeading
          eyebrow="Honest fit"
          title="We are not right for everyone"
          lead="Written down because it saves everybody a fortnight. If you are on the right-hand list, we will tell you on the first call rather than at proposal stage."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <ACard className="p-8">
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-navy">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo/10 text-indigo">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M4 12.5l5.5 5.5L20 7" />
                </svg>
              </span>
              A good fit
            </h3>
            <ul className="mt-6 space-y-4">
              {fitCriteria.good.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-slate-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </ACard>

          <ACard className="p-8">
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-navy">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-flame/10 text-flame">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
              Probably not us
            </h3>
            <ul className="mt-6 space-y-4">
              {fitCriteria.bad.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-slate-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </ACard>
        </div>
      </ASection>

      <ASection tone="navy">
        <AHeading
          eyebrow="The people"
          title="Eleven of us. You will meet four."
          lead="The people in the pitch are the people who do the work. There is no delivery team behind a curtain, and if we are too busy to staff you properly we will say so and give you a date."
          tone="light"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {agencyTeam.map((m) => (
            <div key={m.name} className="rounded-3xl border border-white/12 bg-white/[0.04] p-6">
              <AAvatar initials={m.initials} hue={m.hue} size={52} />
              <h3 className="mt-4 font-display text-base font-semibold text-white">{m.name}</h3>
              <p className="text-xs text-flame">{m.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{m.bio}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <AButton href="/services/contact" variant="flame" size="lg">
            Talk to one of them
          </AButton>
        </div>
      </ASection>
    </>
  );
}
