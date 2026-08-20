import type { Metadata } from "next";
import { services } from "@/lib/agency";
import { AButton, ACard, AHeading, AHero, ASection } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "Case studies from VapePuffs Commerce Studio are published only with client permission and with figures they have verified.",
};

export default function WorkPage() {
  return (
    <>
      <AHero
        eyebrow="Our work"
        title="Case studies, published properly or not at all."
        lead="We do not put a client's numbers on our website until they have seen the write-up and agreed the figures. That takes longer than making them up, which is why this page is short."
        trail={[{ label: "Studio", href: "/services" }, { label: "Our work" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            Ask for references
          </AButton>
          <AButton href="/" variant="outline">
            See the store we run
          </AButton>
        </div>
      </AHero>

      <ASection tone="white">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              What we can show you today
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-text">
              The most complete example of our work is this website and the storefront attached to
              it. It is ours, so we can talk about every decision in it without a confidentiality
              problem — the architecture, the checkout, the age-verification flow, the filtering, the
              trade-offs we got wrong first time.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-text">
              At proposal stage we will put you in touch directly with past clients whose projects
              most resemble yours. No preparation call, no script, and we do not sit in on it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AButton href="/">Browse the storefront</AButton>
              <AButton href="/services/process" variant="outline">
                How we work
              </AButton>
            </div>
          </div>

          <ACard className="p-8">
            <h3 className="font-display text-lg font-semibold text-navy">
              Why there are no numbers on this page
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-text">
              Agency case-study metrics are usually unverifiable, often cherry-picked, and rarely
              attributable to the agency alone. We would rather give you a reference you can
              interrogate than a percentage you have to take on trust.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-text">
              When a client is happy for us to publish their results, this page will carry them with
              their name against them.
            </p>
          </ACard>
        </div>
      </ASection>

      <ASection>
        <AHeading
          title="The kind of work we take on"
          lead="Six services. If your problem does not map onto one of these, say so — we will tell you whether we are the right studio for it."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ACard key={s.slug} className="p-6" hover>
              <h3 className="font-display text-base font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-text">{s.tagline}</p>
              <p className="mt-4 text-xs text-slate-text">
                {s.timeline} · from {s.from}
              </p>
            </ACard>
          ))}
        </div>
      </ASection>

      <section className="border-t border-slate-line bg-navy">
        <div className="container-x py-20 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Tell us what is not working.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65">
            Thirty minutes, no deck, no obligation.
          </p>
          <AButton href="/services/contact" variant="flame" size="lg" className="mt-9">
            Get in touch
          </AButton>
        </div>
      </section>
    </>
  );
}
