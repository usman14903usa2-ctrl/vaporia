import type { Metadata } from "next";
import { agencyFaqs, agencyProcess } from "@/lib/agency";
import { AButton, ACard, AHero, AHeading, ASection } from "@/components/agency/Ui";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "Our process",
  description:
    "Five phases from diagnosis to launch and beyond, each separately scoped, separately priced and separately terminable at two weeks' notice.",
};

const principles = [
  {
    t: "Diagnose before you prescribe",
    d: "We will not quote a build until we have looked at your analytics, watched twenty sessions and spoken to five of your customers. Anyone who quotes a redesign off a screenshot is selling you a shape, not a solution.",
  },
  {
    t: "Fixed price, fixed scope, written down",
    d: "Time and materials makes the agency the only party who benefits from slippage. We price phases fixed, in enough detail to be argued about, and changes go through a written change order with a number on it.",
  },
  {
    t: "Ship in your repository",
    d: "Not ours, not a staging sandbox we hand over at the end. Your organisation, your CI, your engineers on the pull requests from sprint one.",
  },
  {
    t: "Demo on every merge",
    d: "A deploy preview for every branch and a working demo environment updated continuously. You should never be waiting for a Friday show-and-tell to find out what we built.",
  },
  {
    t: "Test the rollback every time",
    d: "We have never had to use one in six years and we build one for every launch anyway. The rollback is not for the likely case, it is for the case that ends your quarter.",
  },
  {
    t: "Leave the team better than you found it",
    d: "Every engagement includes knowledge transfer as a deliverable rather than a courtesy. If your team cannot maintain it after we leave, we have failed regardless of what the metrics say.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <AHero
        eyebrow="How we work"
        title="Five phases. Stop after any of them."
        lead="Each phase is separately scoped, separately priced and terminable at two weeks' notice, with everything produced to that point staying yours. Two clients have used that in six years and both left on good terms."
        trail={[{ label: "Studio", href: "/services" }, { label: "Process" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/pricing" variant="flame">
            See what it costs
          </AButton>
          <AButton href="/services/contact" variant="outline">
            Book a first call
          </AButton>
        </div>
      </AHero>

      <ASection tone="white">
        <ol className="space-y-6">
          {agencyProcess.map((phase, i) => (
            <li
              key={phase.phase}
              className="grid gap-8 rounded-4xl border border-slate-line bg-paper p-8 lg:grid-cols-[auto_1fr_18rem] lg:items-start lg:p-10"
            >
              <div className="flex items-baseline gap-4 lg:block">
                <span className="font-display text-5xl font-semibold text-flame/25 lg:text-6xl">
                  {phase.phase}
                </span>
                <span className="text-sm text-slate-text lg:mt-2 lg:block">{phase.duration}</span>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-navy">
                  {phase.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-text">{phase.body}</p>
                {i === 0 ? (
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-text">
                    The diagnosis document is yours whether or not you go further with us. Several
                    clients have taken it in-house and executed it themselves, which we consider a
                    perfectly good outcome.
                  </p>
                ) : null}
                {i === 3 ? (
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-text">
                    Launch windows are agreed with your team, never imposed. We do not launch on a
                    Friday, before a bank holiday, or in your peak trading fortnight — three rules that
                    have each been learned the hard way, though not by us.
                  </p>
                ) : null}
              </div>
              <ACard className="p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-text">
                  You end up with
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {phase.outputs.map((o) => (
                    <li key={o} className="flex gap-2.5 text-sm text-slate-text">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-flame" aria-hidden="true">
                        <path d="M4 12.5l5.5 5.5L20 7" />
                      </svg>
                      {o}
                    </li>
                  ))}
                </ul>
              </ACard>
            </li>
          ))}
        </ol>
      </ASection>

      <ASection>
        <AHeading
          eyebrow="Principles"
          title="Six rules we do not bend"
          lead="Each of these has cost us at least one project. We have kept them anyway, which is the only real test of whether a principle is one."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <ACard key={p.t} className="p-7" hover>
              <h3 className="font-display text-base font-semibold text-navy">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-text">{p.d}</p>
            </ACard>
          ))}
        </div>
      </ASection>

      <ASection tone="navy">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <AHeading
              eyebrow="Working together"
              title="What we need from you"
              lead="Projects fail on availability far more often than on ability. Three things, and we will say so early if they are not happening."
              tone="light"
            />
          </div>
          <ol className="space-y-4">
            {[
              ["One decision-maker", "Someone who can say yes without convening a committee. Design by consensus produces work nobody objects to and nobody wanted."],
              ["Two hours a week", "A standing session with the same people. Not a status update — a working session where decisions actually get made."],
              ["Access on day one", "Analytics, repository, staging, the ERP if there is one. Every week of access negotiation is a week of the project spent on nothing."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5 rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                <span className="font-mono text-sm text-flame">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </ASection>

      <ASection tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <AHeading eyebrow="Questions" title="Before you ask" />
            <AButton href="/services/contact" variant="flame">
              Ask us directly
            </AButton>
          </div>
          <Accordion items={agencyFaqs} defaultOpen={0} theme="light" />
        </div>
      </ASection>
    </>
  );
}
