import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/store/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Primitives";
import { Accordion } from "@/components/ui/Accordion";
import { site } from "@/lib/site";
import { faqGroups } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Chat, phone or email VapePuffs. Advisors are available 09:00 to 18:00 Monday to Friday, and they are not reading from a script.",
};

export default function ContactPage() {
  const quickFaqs = [faqGroups[0].items[0], faqGroups[0].items[3], faqGroups[3].items[2]];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to someone who actually knows"
        lead="No ticket bots, no call quotas, no scripts. Our advisors are measured on whether your problem got solved, which is why they will happily spend twenty minutes on a four-pound bottle."
        trail={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        hue={200}
      />

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm />

        <div className="space-y-5">
          <div className="rounded-3xl border border-line bg-surface p-7">
            <h2 className="font-display text-lg font-semibold text-cloud">Faster options</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="block rounded-2xl border border-line bg-surface-2 p-4 transition-colors hover:border-violet/50"
                >
                  <span className="block text-xs uppercase tracking-[0.16em] text-dim">Phone</span>
                  <span className="mt-1 block font-display text-base font-semibold text-cloud">
                    {site.phone}
                  </span>
                  <span className="mt-1 block text-xs text-dim">09:00 – 18:00, Monday to Friday</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.supportEmail}`}
                  className="block rounded-2xl border border-line bg-surface-2 p-4 transition-colors hover:border-violet/50"
                >
                  <span className="block text-xs uppercase tracking-[0.16em] text-dim">Email</span>
                  <span className="mt-1 block break-all font-display text-base font-semibold text-cloud">
                    {site.supportEmail}
                  </span>
                  <span className="mt-1 block text-xs text-dim">Replies within one working hour</span>
                </a>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="block rounded-2xl border border-line bg-surface-2 p-4 transition-colors hover:border-violet/50"
                >
                  <span className="block text-xs uppercase tracking-[0.16em] text-dim">Order status</span>
                  <span className="mt-1 block font-display text-base font-semibold text-cloud">
                    Track your order
                  </span>
                  <span className="mt-1 block text-xs text-dim">Instant, no waiting on a reply</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-7">
            <h2 className="font-display text-lg font-semibold text-cloud">Where we are</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed text-muted">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city} {site.address.postcode}
              <br />
              {site.address.country}
            </address>
            <ul className="mt-5 space-y-1.5 border-t border-line pt-5 text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-muted">
                  <span>{h.day}</span>
                  <span className="text-dim">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-violet/25 bg-violet/[0.06] p-7">
            <h2 className="font-display text-base font-semibold text-cloud">Trade or wholesale?</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              We supply independent retailers across the North West with tiered pricing from twelve
              units. Different form, different team.
            </p>
            <Link href="/wholesale" className="mt-4 inline-block text-sm font-semibold text-violet-soft hover:underline">
              Wholesale enquiries →
            </Link>
          </div>
        </div>
      </div>

      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          title="Might save you a message"
          lead="Three of the questions we are asked most. There are another thirty in the full FAQ."
        />
        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <Accordion items={quickFaqs} defaultOpen={0} />
          <div>
            <p className="text-sm leading-relaxed text-muted">
              If you are trying to work out which device or strength suits you, the finder asks four
              questions and gives you an answer in about a minute — often faster than waiting for us.
            </p>
            <Link
              href="/finder"
              className="mt-5 inline-block rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud transition-colors hover:border-violet/60"
            >
              Open the finder
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
