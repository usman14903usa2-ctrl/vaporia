import type { Metadata } from "next";
import { agencyFaqs, agencyPackages, services } from "@/lib/agency";
import { AButton, ACard, AHero, AHeading, ASection } from "@/components/agency/Ui";
import { Accordion } from "@/components/ui/Accordion";
import { cx } from "@/lib/format";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Fixed-price phases, published rates and a £6,500 diagnostic with no obligation. What VapePuffs Commerce Studio charges and why.",
};

export default function PricingPage() {
  return (
    <>
      <AHero
        eyebrow="Pricing"
        title="Published rates. Fixed phases. No day rates."
        lead="Time and materials makes the agency the only party who benefits from things taking longer, so we do not work that way. Every phase is fixed-price against a scope written in enough detail to argue about."
        trail={[{ label: "Studio", href: "/services" }, { label: "Pricing" }]}
      />

      <ASection tone="white">
        <div className="grid gap-6 lg:grid-cols-3">
          {agencyPackages.map((pkg) => (
            <div
              key={pkg.name}
              className={cx(
                "flex flex-col rounded-4xl border p-8",
                pkg.highlight
                  ? "border-navy bg-navy text-white shadow-[0_40px_90px_-45px_rgba(11,16,32,0.6)]"
                  : "border-slate-line bg-paper",
              )}
            >
              {pkg.highlight ? (
                <span className="mb-5 inline-flex w-fit rounded-full bg-flame px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  Most projects
                </span>
              ) : null}
              <h2 className={cx("font-display text-xl font-semibold", pkg.highlight ? "text-white" : "text-navy")}>
                {pkg.name}
              </h2>
              <p className={cx("mt-5 font-display text-4xl font-semibold", pkg.highlight ? "text-white" : "text-navy")}>
                {pkg.price}
              </p>
              <p className={cx("mt-1.5 text-sm", pkg.highlight ? "text-white/60" : "text-slate-text")}>
                {pkg.cadence}
              </p>
              <p className={cx("mt-5 text-sm leading-relaxed", pkg.highlight ? "text-white/75" : "text-slate-text")}>
                {pkg.summary}
              </p>
              <ul className="mt-7 flex-1 space-y-3 border-t pt-6" style={{ borderColor: pkg.highlight ? "rgba(255,255,255,0.12)" : undefined }}>
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className={cx("flex gap-2.5 text-sm", pkg.highlight ? "text-white/75" : "text-slate-text")}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-flame" aria-hidden="true">
                      <path d="M4 12.5l5.5 5.5L20 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <AButton
                href="/services/contact"
                variant={pkg.highlight ? "light" : "solid"}
                className="mt-8 w-full"
              >
                {pkg.cta}
              </AButton>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-text">
          All prices exclude VAT. Quotations are held for 30 days.
        </p>
      </ASection>

      <ASection>
        <AHeading
          eyebrow="By service"
          title="Indicative starting prices"
          lead="Real projects vary, sometimes a lot. These are the floors — the number below which we would not take the work on, because we could not do it properly."
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse overflow-hidden rounded-3xl border border-slate-line text-sm">
            <thead>
              <tr className="bg-paper-2">
                {["Service", "What it covers", "Typical timeline", "From"].map((h) => (
                  <th key={h} scope="col" className="px-6 py-4 text-left font-medium text-navy">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((s, i) => (
                <tr key={s.slug} className={i % 2 ? "bg-paper-2" : "bg-paper"}>
                  <td className="border-t border-slate-line px-6 py-5 font-medium text-navy">{s.title}</td>
                  <td className="border-t border-slate-line px-6 py-5 text-slate-text">{s.tagline}</td>
                  <td className="border-t border-slate-line px-6 py-5 text-slate-text">{s.timeline}</td>
                  <td className="border-t border-slate-line px-6 py-5 font-semibold text-navy">{s.from}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ASection>

      <ASection tone="navy">
        <AHeading
          eyebrow="How we price"
          title="Four things worth knowing before the proposal"
          tone="light"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              t: "Phases, not projects",
              d: "You commit one phase at a time. Nobody signs a £48,000 contract on the strength of a first meeting, and we would be suspicious of anyone who asked you to.",
            },
            {
              t: "Change orders are written and priced",
              d: "Scope changes are normal and we are not precious about them. They just get a document and a number, so nobody is surprised at invoice time.",
            },
            {
              t: "Payment is 40 / 40 / 20",
              d: "Forty per cent at phase start, forty at the midpoint milestone, twenty on completion. Retainers are billed monthly in advance.",
            },
            {
              t: "Equity occasionally, on request",
              d: "For early-stage brands where it makes more sense than cash, and only where we would have taken the project at full rate anyway. Ask us.",
            },
          ].map((c) => (
            <div key={c.t} className="rounded-3xl border border-white/12 bg-white/[0.04] p-7">
              <h3 className="font-display text-base font-semibold text-white">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{c.d}</p>
            </div>
          ))}
        </div>
      </ASection>

      <ASection tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <AHeading eyebrow="Questions" title="The commercial ones" />
            <ACard className="p-7">
              <h3 className="font-display text-base font-semibold text-navy">
                Start with the diagnostic
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-text">
                £6,500, two weeks, and you keep the document whether or not you carry on with us.
                Several clients have taken it in-house and executed it themselves. That is a fine
                outcome and we would rather that than a build you were not ready for.
              </p>
              <AButton href="/services/contact" variant="flame" className="mt-6">
                Book a diagnostic
              </AButton>
            </ACard>
          </div>
          <Accordion items={agencyFaqs} defaultOpen={4} theme="light" />
        </div>
      </ASection>
    </>
  );
}
