import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy, services } from "@/lib/agency";
import { AAvatar, AButton, ACard, AHero, AHeading, ASection, CaseArt } from "@/components/agency/Ui";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return { title: `${study.client} — ${study.headline}`, description: study.summary };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const more = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);
  const usedServices = services.filter((s) => study.services.includes(s.title));

  return (
    <>
      <AHero
        eyebrow={`${study.client} · ${study.sector} · ${study.year}`}
        title={study.headline}
        lead={study.summary}
        trail={[
          { label: "Studio", href: "/services" },
          { label: "Our work", href: "/services/work" },
          { label: study.client },
        ]}
      >
        <div className="mt-9 flex flex-wrap gap-2">
          {study.services.map((s) => (
            <span key={s} className="rounded-full border border-slate-line bg-paper px-4 py-2 text-sm text-slate-text">
              {s}
            </span>
          ))}
        </div>
      </AHero>

      <div className="container-x -mt-2 pt-10">
        <CaseArt hue={study.hue} className="aspect-21/9 w-full rounded-4xl border border-slate-line" />
      </div>

      <ASection>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {study.results.map((r) => (
            <div key={r.label} className="rounded-3xl border border-slate-line bg-paper-2 p-7">
              <div className="font-display text-4xl font-semibold text-navy">{r.value}</div>
              <div className="mt-2 text-sm leading-snug text-slate-text">{r.label}</div>
            </div>
          ))}
        </div>
      </ASection>

      <ASection tone="white" className="pt-0">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              The problem
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-text">{study.challenge}</p>

            <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              What we did
            </h2>
            <ol className="mt-6 space-y-4">
              {study.approach.map((step, i) => (
                <li key={step} className="flex gap-5 rounded-2xl border border-slate-line bg-paper p-6">
                  <span className="font-mono text-sm text-flame">0{i + 1}</span>
                  <p className="text-sm leading-relaxed text-slate-text">{step}</p>
                </li>
              ))}
            </ol>

            <figure className="mt-12 rounded-4xl border border-slate-line bg-navy p-8 sm:p-10">
              <svg width="30" height="24" viewBox="0 0 30 24" fill="none" className="text-flame" aria-hidden="true">
                <path
                  d="M0 24V13.4C0 6 4.2 1 11.4 0l1 3.4C8 4.6 6 7.2 6 11h5.6v13zM17 24V13.4C17 6 21.2 1 28.4 0l1 3.4C25 4.6 23 7.2 23 11h5.6v13z"
                  fill="currentColor"
                />
              </svg>
              <blockquote className="mt-6 font-display text-xl leading-relaxed text-white sm:text-2xl">
                “{study.quote.text}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                <AAvatar initials={study.quote.initials} hue={study.hue} size={44} />
                <div>
                  <div className="text-sm font-medium text-white">{study.quote.author}</div>
                  <div className="text-xs text-white/55">{study.quote.role}</div>
                </div>
              </figcaption>
            </figure>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ACard className="p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-text">
                At a glance
              </h3>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ["Client", study.client],
                  ["Sector", study.sector],
                  ["Delivered", study.year],
                  ["Services", study.services.join(", ")],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-slate-line pb-3 last:border-0">
                    <dt className="shrink-0 text-slate-text">{k}</dt>
                    <dd className="text-right font-medium text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </ACard>

            {usedServices.length ? (
              <ACard className="p-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-text">
                  Services used
                </h3>
                <ul className="mt-4 space-y-3">
                  {usedServices.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="group block">
                        <span className="block text-sm font-semibold text-navy group-hover:text-flame">
                          {s.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-text">From {s.from}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </ACard>
            ) : null}

            <ACard className="bg-flame p-7 text-white">
              <h3 className="font-display text-lg font-semibold">Similar problem?</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                If any of this sounds like your store, the first call is thirty minutes and costs
                nothing.
              </p>
              <AButton href="/services/contact" variant="light" className="mt-6">
                Get in touch
              </AButton>
            </ACard>
          </aside>
        </div>
      </ASection>

      <ASection>
        <AHeading title="More work" action={<AButton href="/services/work" variant="outline">All case studies</AButton>} />
        <div className="grid gap-6 md:grid-cols-3">
          {more.map((c) => (
            <Link
              key={c.slug}
              href={`/services/work/${c.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-line bg-paper-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-35px_rgba(11,16,32,0.4)]"
            >
              <CaseArt hue={c.hue} className="aspect-16/10 w-full" />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">{c.client}</p>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-navy">
                  {c.headline}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </ASection>
    </>
  );
}
