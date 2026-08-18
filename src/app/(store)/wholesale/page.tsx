import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button, Eyebrow, Section, SectionHeading, Stat } from "@/components/ui/Primitives";
import { Accordion } from "@/components/ui/Accordion";
import { ContactForm } from "@/components/store/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wholesale & trade",
  description:
    "Trade supply for independent retailers across the North West. Tiered pricing from twelve units, next-day delivery, and no minimum ongoing commitment.",
};

const tiers = [
  { name: "Tier 1", units: "12 – 47 units", discount: "22% off RRP", terms: "Payment on order" },
  { name: "Tier 2", units: "48 – 143 units", discount: "31% off RRP", terms: "14-day terms available" },
  { name: "Tier 3", units: "144 – 479 units", discount: "38% off RRP", terms: "30-day terms available" },
  { name: "Tier 4", units: "480+ units", discount: "Negotiated", terms: "30-day terms, named account manager" },
];

const wholesaleFaqs = [
  {
    q: "What is the minimum order?",
    a: "Twelve units of any mix. There is no ongoing commitment and no minimum monthly spend — order once and never again if it does not work out for you.",
  },
  {
    q: "Do I need a licence?",
    a: "Not a licence as such, but we will need your company number or sole-trader details, a VAT number if you have one, and confirmation that you operate a Challenge 25 policy. We check that the trading address is a real retail premises.",
  },
  {
    q: "Can I mix categories within a tier?",
    a: "Yes. Tier is based on total unit count across the order, so a mixed pallet of liquid, coils and disposables counts as one number.",
  },
  {
    q: "Do you supply own-label?",
    a: "For Tier 4 accounts, yes — we can arrange own-label e-liquid from 2,000 units per flavour, including TRPR notification and lab reporting in your name. It takes about fourteen weeks from brief to first delivery.",
  },
  {
    q: "How does delivery work for trade?",
    a: "Free on orders over £400, otherwise £9.50 on a pallet or £5.95 on a parcel. Next working day if ordered before 14:00. Loose cells go by road only, which can add a day outside the mainland.",
  },
  {
    q: "What about faulty stock and returns?",
    a: "Faulty hardware is credited on notification with a photograph — we do not make you ship it back and wait. Unopened stock can be returned within 60 days at 85% credit. Short-dated liquid is discounted rather than returned.",
  },
];

export default function WholesalePage() {
  return (
    <>
      <PageHeader
        eyebrow="Trade"
        title="Wholesale supply for independent retailers"
        lead="We supply just under two hundred independent shops across the North West. Same stock we sell online, same batch codes, same paperwork — at trade pricing from twelve units."
        trail={[{ label: "Home", href: "/" }, { label: "Wholesale" }]}
        hue={32}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#enquire">Open a trade account</Button>
          <Button href={`tel:${site.phone.replace(/\s/g, "")}`} variant="outline">
            Call {site.phone}
          </Button>
        </div>
      </PageHeader>

      <Section className="border-b border-line bg-surface/30">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value="196" label="Independent retailers supplied" />
          <Stat value="12" label="Minimum units per order" />
          <Stat value="Next day" label="Before 14:00, mainland UK" />
          <Stat value="0" label="Minimum ongoing commitment" />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Pricing"
          title="Four tiers, based on units not spend"
          lead="Tier is calculated on total units across the order, so a mixed order counts as one number. Prices are held for 30 days from quotation."
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse overflow-hidden rounded-3xl border border-line text-sm">
            <thead>
              <tr className="bg-surface-2">
                {["Tier", "Order size", "Trade price", "Terms"].map((h) => (
                  <th key={h} scope="col" className="px-6 py-4 text-left font-medium text-cloud">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tiers.map((t, i) => (
                <tr key={t.name} className={i % 2 ? "bg-surface" : "bg-surface/40"}>
                  <td className="border-t border-line px-6 py-4 font-medium text-cloud">{t.name}</td>
                  <td className="border-t border-line px-6 py-4 text-muted">{t.units}</td>
                  <td className="border-t border-line px-6 py-4 text-mint">{t.discount}</td>
                  <td className="border-t border-line px-6 py-4 text-muted">{t.terms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-dim">
          All trade prices exclude VAT. Clearance and final-sale lines are not available at trade
          pricing because they are already below cost.
        </p>
      </Section>

      <Section className="border-y border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="amber">What you get</Eyebrow>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
              The boring parts, done properly.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Trading Standards will ask you for paperwork at some point. Every line we supply comes
              with its TRPR notification reference and a batch-coded lab report, and we keep a copy on
              your account so you are not the one hunting for it two years later.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              "TRPR notification references supplied for every SKU",
              "Batch-coded lab reports, retained on your account",
              "Authenticity documentation for coils and cells",
              "Point-of-sale material and shelf strips at no charge",
              "Staff product training, in person or over a call",
              "Faulty stock credited on a photograph, not a return",
            ].map((f) => (
              <li key={f} className="flex gap-3 rounded-2xl border border-line bg-surface p-5 text-sm text-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-mint" aria-hidden="true">
                  <path d="M4 12.5l5.5 5.5L20 7" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Trade questions" title="Before you ask" />
        <Accordion items={wholesaleFaqs} defaultOpen={0} />
      </Section>

      <Section id="enquire" className="border-t border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
              Open a trade account
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Tell us roughly what you sell and how much of it. We will come back within one working
              day with a tier, an indicative price list and a list of what we need from you.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Set-up takes two to three working days once we have your company details and confirmation
              of your Challenge 25 policy. There is no application fee and no ongoing commitment.
            </p>
            <dl className="mt-8 space-y-2 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Trade line</dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-cloud hover:text-violet-soft">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="break-all text-cloud hover:text-violet-soft">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
