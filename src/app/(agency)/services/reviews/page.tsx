import type { Metadata } from "next";
import { AButton, ACard, AHeading, AHero, ASection } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Reviews & references",
  description:
    "How VapePuffs Commerce Studio handles client feedback and references — and why we do not publish testimonials we cannot substantiate.",
};

export default function ReviewsPage() {
  return (
    <>
      <AHero
        eyebrow="Reviews & references"
        title="No testimonials until there are real ones."
        lead="A wall of quotes is the easiest thing on the internet to invent, so it is worth almost nothing to you. Here is what we do instead."
        trail={[{ label: "Studio", href: "/services" }, { label: "Reviews" }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            Ask for references
          </AButton>
          <AButton href="/services/work" variant="outline">
            See our work
          </AButton>
        </div>
      </AHero>

      <ASection tone="white">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Talk to them, not to us
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-text">
              At proposal stage we will introduce you to past clients whose projects most resemble
              yours — including, if you ask, one where things went wrong. There is no preparation
              call, no script, and we do not listen in.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-text">
              That is a slower and more uncomfortable way to build trust than a quote carousel, and
              it is the only one that actually tells you anything.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-text">
              When a client gives us permission to publish their feedback with their name against it,
              it will appear here, unedited.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AButton href="/services/contact">Request references</AButton>
              <AButton href="/services/process" variant="outline">
                How we work
              </AButton>
            </div>
          </div>

          <ACard className="p-8">
            <h3 className="font-display text-lg font-semibold text-navy">What we ask clients</h3>
            <ol className="mt-6 space-y-5">
              {[
                ["At project close", "What did we get wrong, and what would you tell someone considering us?"],
                ["Six months later", "Did the work hold up once we had left, and could your team maintain it?"],
                ["Either time", "Would you take a reference call from a prospective client of ours?"],
              ].map(([when, q], i) => (
                <li key={when} className="flex gap-4">
                  <span className="font-mono text-xs text-flame">0{i + 1}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-navy">{when}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-text">{q}</p>
                  </div>
                </li>
              ))}
            </ol>
          </ACard>
        </div>
      </ASection>

      <ASection tone="navy">
        <AHeading
          eyebrow="In the meantime"
          title="Judge us on something you can inspect"
          lead="This storefront is ours. Poke at the filtering, the checkout, the age gate and the performance — then decide whether you want the people who built it working on yours."
          tone="light"
          align="center"
        />
        <div className="flex flex-wrap justify-center gap-3">
          <AButton href="/" variant="light" size="lg">
            Browse the storefront
          </AButton>
          <AButton
            href="/services/contact"
            variant="outline"
            size="lg"
            className="border-white/25 text-white hover:border-white/60 hover:bg-white/5"
          >
            Get in touch
          </AButton>
        </div>
      </ASection>
    </>
  );
}
