import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups } from "@/lib/faq";
import { site } from "@/lib/site";
import { Accordion } from "@/components/ui/Accordion";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Delivery, age verification, nicotine strengths, coil life, returns and payment — answered properly, by the people who handle these questions every day.",
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    ),
  };

  const total = faqGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow="Help centre"
        title="Frequently asked questions"
        lead={`${total} answers across five topics, written by the advisors who take these calls. If yours is not here, we are on chat and phone from 09:00 to 18:00 on weekdays.`}
        trail={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      >
        <nav className="mt-8 flex flex-wrap gap-2" aria-label="FAQ topics">
          {faqGroups.map((g) => (
            <a
              key={g.slug}
              href={`#${g.slug}`}
              className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-violet/50 hover:text-cloud"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      {faqGroups.map((group, i) => (
        <Section
          key={group.slug}
          id={group.slug}
          className={i % 2 ? "border-t border-line bg-surface/30" : ""}
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.5fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">
                {group.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{group.blurb}</p>
              <p className="mt-4 text-xs text-dim">
                {group.items.length} {group.items.length === 1 ? "question" : "questions"}
              </p>
            </div>
            <Accordion items={group.items} defaultOpen={i === 0 ? 0 : -1} />
          </div>
        </Section>
      ))}

      <Section className="border-t border-line">
        <div className="grid gap-6 rounded-4xl border border-line bg-[linear-gradient(140deg,rgba(139,92,246,0.14),transparent_60%)] p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
              Still stuck?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
              Our advisors are not reading from a script and there is no call quota, so ask the
              awkward question. If we cannot fix it on the first contact we will tell you what happens
              next and when.
            </p>
          </div>
          <div className="grid gap-3">
            <Link
              href="/contact"
              className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-violet/50"
            >
              <span className="block text-sm font-semibold text-cloud">Message us</span>
              <span className="mt-1 block text-xs text-dim">Replies within one working hour</span>
            </Link>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-violet/50"
            >
              <span className="block text-sm font-semibold text-cloud">{site.phone}</span>
              <span className="mt-1 block text-xs text-dim">09:00 – 18:00, Monday to Friday</span>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
