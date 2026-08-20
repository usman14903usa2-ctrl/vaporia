import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button, Eyebrow, Section, SectionHeading } from "@/components/ui/Primitives";
import { ProductArt } from "@/components/ui/ProductArt";
import { site } from "@/lib/site";


export const metadata: Metadata = {
  title: "About us",
  description:
    "VapePuffs is an independent vape retailer based in Manchester, selling devices, disposables, e-liquids, coils and accessories.",
};

const principles = [
  {
    title: "We would rather lose a sale than sell you the wrong thing",
    body: "If a cheaper device suits you better, we will say so. Getting someone onto the wrong strength or the wrong draw is the fastest way to have them give up on vaping entirely.",
  },
  {
    title: "We say what we know and what we do not",
    body: "Puff counts are manufacturer figures and we label them as such. Where we have tested something ourselves we say so. Where we have not, we do not pretend otherwise.",
  },
  {
    title: "Authorised distribution only",
    body: "Coils, pods and cells come direct from the brand or through an authorised distributor. Counterfeit mesh burns dry, and counterfeit cells are genuinely dangerous.",
  },
  {
    title: "The customer is often mid-quit",
    body: "A large share of the people we serve are trying to stop smoking. That raises the stakes on getting the advice right, and it rules out a few easy revenue tricks.",
  },
];



export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="We sell nicotine, so we take it seriously."
        lead="VapePuffs is an independent retailer based in Manchester. A lot of our customers come to us trying to stop smoking, which sets a fairly high bar for getting the advice right."
        trail={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Eyebrow>What we are</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
              An independent shop, not a marketplace listing.
            </h2>
            <div className="prose-vp mt-6 text-base text-muted">
              <p>
                We stock devices, disposables, e-liquids, coils and the accessories that go with
                them, and we ship them from our own unit in Manchester rather than drop-shipping from
                somewhere we have never seen.
              </p>
              <p>
                Nicotine is an addictive substance and it is age-restricted for good reason, so we
                treat the advice side of this seriously. If you tell us what you smoke and how you
                want it to feel, we will point you at a strength and a device rather than at whatever
                carries the best margin.
              </p>
              <p>
                Where a manufacturer makes a claim — a puff count, a battery life — we pass it on as
                theirs rather than dressing it up as ours. Coils, pods and cells are bought direct or
                through authorised distributors, because counterfeit hardware is a real problem in
                this category.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/finder">Find your setup</Button>
              <Button href="/contact" variant="outline">
                Ask us something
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

      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="Four things we hold to"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {principles.map((v) => (
            <div key={v.title} className="rounded-3xl border border-line bg-surface p-7">
              <h3 className="font-display text-lg font-semibold text-cloud">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.body}</p>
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
Everything ships from our own unit in Manchester — no drop-shipping and no
              third-party fulfilment. Our retail shop is in the Northern Quarter.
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
              Building an ecommerce business yourself? Our studio works with other brands —{" "}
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
