import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button, Eyebrow, Section, SectionHeading } from "@/components/ui/Primitives";
import { ProductArt } from "@/components/ui/ProductArt";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit our shop",
  description:
    "Our Manchester Northern Quarter shop, plus the Harris Street fulfilment unit for click and collect. Opening hours, what you can do in person and how to find us.",
};

const stores = [
  {
    name: "Northern Quarter",
    kind: "Retail shop",
    address: ["47 Tib Street", "Northern Quarter", "Manchester M4 1LX"],
    hue: 268,
    icon: "device" as const,
    hours: [
      ["Monday – Friday", "10:00 – 19:00"],
      ["Saturday", "10:00 – 18:00"],
      ["Sunday", "11:00 – 16:00"],
    ],
    features: [
      "Full range of devices with working demo units",
      "Flavour bar — try before you buy on 60 liquids",
      "Free coil fitting and device diagnostics",
      "Battery recycling point",
      "Challenge 25 in operation",
    ],
    note: "Around 340 conversations a week and about a third of them are first-time switchers. Nobody will rush you.",
  },
  {
    name: "Harris Street",
    kind: "Fulfilment unit — collection only",
    address: [site.address.line1, site.address.line2, `${site.address.city} ${site.address.postcode}`],
    hue: 32,
    icon: "bundle" as const,
    hours: [
      ["Monday – Friday", "09:00 – 17:30"],
      ["Saturday", "10:00 – 14:00"],
      ["Sunday", "Closed"],
    ],
    features: [
      "Click and collect from 16:00, same day if ordered by 14:00",
      "Trade collections by arrangement",
      "Returns drop-off",
      "No retail browsing — collection only",
      "Photo ID required for collection",
    ],
    note: "This is where every online order is picked and packed. It is a warehouse rather than a shop, so bring your order number.",
  },
];

export default function StoresPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visit us"
        title="Two Manchester sites"
        lead="A proper shop in the Northern Quarter with a flavour bar and working demo units, and the fulfilment unit up in Cheetham Hill for click and collect."
        trail={[{ label: "Home", href: "/" }, { label: "Visit us" }]}
        hue={340}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          {stores.map((store) => (
            <div key={store.name} className="overflow-hidden rounded-4xl border border-line bg-surface">
              <ProductArt hue={store.hue} icon={store.icon} className="aspect-16/9 w-full" />
              <div className="p-8">
                <Eyebrow tone={store.hue === 268 ? "violet" : "amber"}>{store.kind}</Eyebrow>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">
                  {store.name}
                </h2>
                <address className="mt-4 text-sm not-italic leading-relaxed text-muted">
                  {store.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-dim">
                  Opening hours
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {store.hours.map(([day, time]) => (
                    <li key={day} className="flex justify-between gap-4 text-muted">
                      <span>{day}</span>
                      <span className="text-dim">{time}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-dim">
                  What you can do here
                </h3>
                <ul className="mt-3 space-y-2">
                  {store.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-muted">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-mint" aria-hidden="true">
                        <path d="M4 12.5l5.5 5.5L20 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-2xl border border-line bg-surface-2 p-4 text-sm leading-relaxed text-muted">
                  {store.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          eyebrow="In person"
          title="Worth the trip if you are undecided"
          lead="Everything on this list is free and none of it requires you to buy anything."
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "The flavour bar",
              d: "Sixty liquids on tap with disposable tips. Working out which of three fruits you actually like takes four minutes in person and three weeks by post.",
            },
            {
              t: "Working demo units",
              d: "Every device we sell, charged and filled, so you can feel the difference between a tight MTL draw and an airy one before committing.",
            },
            {
              t: "Free diagnostics",
              d: "Bring a device that is leaking, spitting or tasting burnt. Nine times out of ten we fix it at the counter in five minutes at no charge.",
            },
            {
              t: "Battery recycling",
              d: "Drop off dead cells and old devices, ours or anyone else's. Lithium cells should never go in a household bin.",
            },
          ].map((c) => (
            <div key={c.t} className="rounded-3xl border border-line bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-cloud">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 rounded-4xl border border-line bg-[linear-gradient(140deg,rgba(139,92,246,0.12),transparent_60%)] p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
              Cannot get to us?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              The finder covers most of what our floor staff would ask you, and our advisors will
              happily do the same conversation over the phone. If you cannot use the website to order,
              call us and we will take it over the phone at the online price with free delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/finder">Open the finder</Button>
            <Button href="/contact" variant="outline">
              Contact us
            </Button>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-dim">
          Trade customer collecting a pallet?{" "}
          <Link href="/wholesale" className="text-violet-soft hover:underline">
            Arrange it through the wholesale team
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
