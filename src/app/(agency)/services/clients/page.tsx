import type { Metadata } from "next";
import { AButton, ACard, AHeading, AHero, ASection } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Who VapePuffs Commerce Studio is a good fit for, who we are not, and how we handle client confidentiality and references.",
};

const fit = {
  good: [
    "Trading businesses with real traffic and order data — there needs to be something to diagnose",
    "Consumable or repeat-purchase categories, where retention is most of the business",
    "Teams with at least one technical person who wants to own the work afterwards",
    "Anyone who has been burned by an agency that would not let them see the repository",
    "Businesses that would rather be told no than sold a project that does not fit",
  ],
  bad: [
    "Pre-launch brands with no traffic. There is nothing to diagnose and we would be guessing.",
    "Anyone who wants a theme installed. That is a short job and we are the wrong price for it.",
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
        title="Who we are a fit for, and who we are not."
        lead="We run a small number of projects at a time, which means saying no more often than yes. It is more useful to be direct about that here than on the third call."
        trail={[{ label: "Studio", href: "/services" }, { label: "Clients" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            See if we are a fit
          </AButton>
          <AButton href="/services/pricing" variant="outline">
            See pricing
          </AButton>
        </div>
      </AHero>

      <ASection tone="white">
        <div className="grid gap-6 lg:grid-cols-2">
          <ACard className="p-8">
            <h2 className="flex items-center gap-3 font-display text-lg font-semibold text-navy">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo/10 text-indigo">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M4 12.5l5.5 5.5L20 7" />
                </svg>
              </span>
              A good fit
            </h2>
            <ul className="mt-6 space-y-4">
              {fit.good.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-slate-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </ACard>

          <ACard className="p-8">
            <h2 className="flex items-center gap-3 font-display text-lg font-semibold text-navy">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-flame/10 text-flame">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
              Probably not us
            </h2>
            <ul className="mt-6 space-y-4">
              {fit.bad.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-slate-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </ACard>
        </div>
      </ASection>

      <ASection>
        <AHeading
          eyebrow="Confidentiality"
          title="Why there are no client logos here"
          lead="Most of our work sits behind a commercial confidentiality clause, and a logo wall implies endorsements we have not asked for."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              t: "We ask before we publish",
              d: "A client's name goes on this site only when they have read the write-up and agreed to it. Until then it stays off.",
            },
            {
              t: "References beat logos",
              d: "At proposal stage we introduce you directly to past clients whose projects resemble yours. You talk to them without us in the room.",
            },
            {
              t: "Our own store is open",
              d: "The most detailed thing we can show you is the storefront we run ourselves, where we can discuss every decision freely.",
            },
          ].map((c) => (
            <ACard key={c.t} className="p-7">
              <h3 className="font-display text-base font-semibold text-navy">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-text">{c.d}</p>
            </ACard>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            Ask for references
          </AButton>
          <AButton href="/" variant="outline">
            Browse our storefront
          </AButton>
        </div>
      </ASection>
    </>
  );
}
