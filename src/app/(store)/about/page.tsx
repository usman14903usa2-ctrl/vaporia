import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar, Button, Eyebrow, Section, SectionHeading, Stat } from "@/components/ui/Primitives";
import { ProductArt } from "@/components/ui/ProductArt";
import { site } from "@/lib/site";

const cultureValues = [
  {
    title: "Say the actual number",
    body: "If a disposable does 6,200 puffs, we do not print 8,000 on the box. This applies internally too — no rounded-up roadmaps, no optimistic dates.",
  },
  {
    title: "The customer is often mid-quit",
    body: "A large share of the people we serve are trying to stop smoking. That raises the stakes on getting the advice right and rules out a few easy revenue tricks.",
  },
  {
    title: "Small team, real ownership",
    body: "Thirty-eight people. Nobody's job is to shepherd someone else's work through a process. If you own it, you decide it.",
  },
  {
    title: "Disagree in the room",
    body: "We would rather have the argument before we ship than the post-mortem after. Bring the objection while it can still change something.",
  },
];

export const metadata: Metadata = {
  title: "About us",
  description:
    "VapePuffs is an independent vape retailer in Manchester. We bench-test what we sell, batch-code every liquid and publish puff counts we measured ourselves.",
};

const timeline = [
  {
    year: "2019",
    title: "A market stall and 40 SKUs",
    body: "Two of us, a folding table in Manchester, and a spreadsheet of forty products. We sold out on the second Saturday and spent the profit on more stock.",
  },
  {
    year: "2021",
    title: "The puff machine",
    body: "We bought a puff machine because a supplier's 8,000-puff claim did not survive contact with reality. We have measured every disposable ourselves since.",
  },
  {
    year: "2023",
    title: "Batch codes on every bottle",
    body: "Every liquid we sell now carries a code on the neck label that resolves to its own lab report. It cost us two suppliers who would not provide the paperwork.",
  },
  {
    year: "2024",
    title: "The Harris Street unit",
    body: "We moved into our own fulfilment unit in Manchester and brought picking in-house. Same-day dispatch before 15:00 started that month and has not slipped since.",
  },
  {
    year: "2026",
    title: "Thirty-eight people",
    body: "A four-day week, equity for everyone, and a customer base of just over thirty-one thousand people who mostly used to smoke.",
  },
];

const team = [
  { name: "Ines Karlsen", role: "Chief Operating Officer", initials: "IK", hue: 268, bio: "Fifteen years in retail operations. Owns compliance, buying and the argument about what we will not stock." },
  { name: "Priya Raghavan", role: "Head of Engineering", initials: "PR", hue: 200, bio: "Built and still owns the storefront. Writes the code and answers the tickets when it breaks." },
  { name: "Hannah Doyle", role: "Head of Customer Experience", initials: "HD", hue: 152, bio: "Has personally handled several thousand switching conversations. Wrote most of our guides." },
  { name: "Dev Sharma", role: "Operations Manager", initials: "DS", hue: 32, bio: "Runs the unit and the retail shop. The reason the 15:00 cut-off is a promise rather than a hope." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="We sell nicotine, so we take it seriously."
        lead="VapePuffs is independent, Manchester-based and thirty-eight people strong. Most of our customers came to us trying to stop smoking, which sets a fairly high bar for getting the advice right."
        trail={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Eyebrow>Why we started</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
              Because the numbers on the box were not true.
            </h2>
            <div className="prose-vp mt-6 text-base text-muted">
              <p>
                Two of us started this after buying a batch of disposables advertised at eight
                thousand puffs and getting closer to five. That is not a rounding error, it is a
                thirty-eight per cent overstatement, and at the time nobody in the industry seemed
                especially bothered about it.
              </p>
              <p>
                So we bought a puff machine. Since 2021 every disposable on this site has been
                measured on three units drawn at random from our own received stock, at a three-second
                draw, with the lowest result rounded down. Sometimes our figure matches the
                manufacturer&rsquo;s. Often it does not, and we publish ours anyway.
              </p>
              <p>
                The same principle runs through the rest of it: batch codes that resolve to a real
                lab report, coils bought through authorised distribution with the paperwork on file,
                and a support team measured on whether the problem got solved rather than how quickly
                the call ended.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/blog/how-we-verify-puff-counts">How we verify puff counts</Button>
              <Button href="/careers" variant="outline">
                Work with us
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ProductArt hue={268} icon="device" className="aspect-3/4 w-full rounded-3xl border border-line" />
            <div className="grid gap-4">
              <ProductArt hue={152} icon="bottle" className="aspect-square w-full rounded-3xl border border-line" />
              <ProductArt hue={32} icon="coil" className="aspect-square w-full rounded-3xl border border-line" />
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-y border-line bg-surface/30">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="31,000+" label="Customers supported since 2019" />
          <Stat value="412" label="Liquids currently in stock" />
          <Stat value="1 in 3" label="Products rejected at testing" />
          <Stat value="4.8★" label="Average from 9,400 reviews" />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we got here" title="Seven years, in five steps" />
        <ol className="relative space-y-6 border-l border-line pl-8">
          {timeline.map((t) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[2.28rem] top-1.5 h-3 w-3 rounded-full border-2 border-ink bg-violet" aria-hidden="true" />
              <p className="font-mono text-xs text-violet-soft">{t.year}</p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-cloud">{t.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          eyebrow="How we work"
          title="Four things we will not trade away"
          lead="These came out of a workshop that took three hours and produced one genuine argument, which we take as a good sign."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {cultureValues.map((v) => (
            <div key={v.title} className="rounded-3xl border border-line bg-surface p-7">
              <h3 className="font-display text-lg font-semibold text-cloud">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="The team" title="Who you are actually dealing with" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="rounded-3xl border border-line bg-surface p-6">
              <Avatar initials={m.initials} hue={m.hue} size={52} />
              <h3 className="mt-4 font-display text-base font-semibold text-cloud">{m.name}</h3>
              <p className="text-xs text-violet-soft">{m.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="amber">Where we are</Eyebrow>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
              One unit, one shop, one phone number.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Everything ships from our own unit in Manchester — no drop-shipping, no third-party
              fulfilment, no mystery about where your parcel actually comes from. Our retail shop is a
              short walk away in the Northern Quarter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/stores" variant="outline">
                Visit the shop
              </Button>
              <Button href="/contact" variant="ghost">
                Get in touch
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">Head office &amp; fulfilment</h3>
            <address className="mt-4 text-base not-italic leading-relaxed text-cloud">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city} {site.address.postcode}
              <br />
              {site.address.country}
            </address>
            <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Phone</dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-cloud hover:text-violet-soft">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="text-cloud hover:text-violet-soft">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Company no.</dt>
                <dd className="text-cloud">11482093</dd>
              </div>
            </dl>
            <p className="mt-6 text-xs leading-relaxed text-dim">
              Building an ecommerce business yourself? Our studio does this for other brands —{" "}
              <Link href="/services" className="text-violet-soft hover:underline">
                see what we build
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
