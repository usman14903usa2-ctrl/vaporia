import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agencyProcess, caseStudies, getService, services } from "@/lib/agency";
import {
  AButton,
  ACard,
  AHero,
  AHeading,
  ASection,
  AServiceIcon,
  CaseArt,
} from "@/components/agency/Ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return { title: service.title, description: service.description.slice(0, 155) };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = caseStudies.filter((c) => c.services.includes(service.title)).slice(0, 2);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <AHero
        eyebrow={service.tagline}
        title={service.title}
        lead={service.description}
        trail={[
          { label: "Studio", href: "/services" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      >
        <dl className="mt-9 flex flex-wrap gap-x-12 gap-y-5">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-slate-text">Starting from</dt>
            <dd className="mt-1.5 font-display text-2xl font-semibold text-navy">{service.from}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-slate-text">Typical timeline</dt>
            <dd className="mt-1.5 font-display text-2xl font-semibold text-navy">{service.timeline}</dd>
          </div>
        </dl>
        <div className="mt-9 flex flex-wrap gap-3">
          <AButton href="/services/contact" variant="flame">
            Discuss this project
          </AButton>
          <AButton href="/services/pricing" variant="outline">
            See how we price
          </AButton>
        </div>
      </AHero>

      <ASection tone="white">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <AServiceIcon name={service.icon} />
            <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              What you get
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-text">
              Scope is fixed and written in enough detail to be argued about before anyone signs.
              Anything added later goes through a written change order with a price on it — we do not
              run time and materials, because it makes us the only party who benefits from things
              taking longer.
            </p>
            <ul className="mt-8 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-3.5 rounded-2xl border border-slate-line bg-paper p-5 text-sm leading-relaxed text-slate-text">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-flame" aria-hidden="true">
                    <path d="M4 12.5l5.5 5.5L20 7" />
                  </svg>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <ACard className="p-7">
              <h3 className="font-display text-lg font-semibold text-navy">How this one runs</h3>
              <ol className="mt-5 space-y-4">
                {agencyProcess.slice(0, 4).map((p) => (
                  <li key={p.phase} className="flex gap-4">
                    <span className="font-mono text-xs text-flame">{p.phase}</span>
                    <div>
                      <p className="text-sm font-medium text-navy">{p.title}</p>
                      <p className="mt-1 text-xs text-slate-text">{p.duration}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/services/process" className="mt-6 inline-block text-sm font-semibold text-navy underline decoration-flame/40 underline-offset-4 hover:decoration-flame">
                The full process →
              </Link>
            </ACard>

            <ACard className="bg-navy p-7 text-white">
              <h3 className="font-display text-lg font-semibold">Not sure this is the right one?</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                About a third of first calls end with us recommending something smaller, or nothing at
                all. Tell us the problem rather than the solution and we will say which of the six
                actually fits.
              </p>
              <AButton href="/services/contact" variant="light" className="mt-6">
                Thirty-minute call
              </AButton>
            </ACard>
          </div>
        </div>
      </ASection>

      {related.length ? (
        <ASection>
          <AHeading
            eyebrow="Proof"
            title={`Where we have done this before`}
            action={<AButton href="/services/work" variant="outline">All case studies</AButton>}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((study) => (
              <Link
                key={study.slug}
                href={`/services/work/${study.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-line bg-paper-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-35px_rgba(11,16,32,0.4)]"
              >
                <CaseArt hue={study.hue} className="aspect-16/9 w-full" />
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-flame">
                    {study.client}
                  </p>
                  <h3 className="mt-2.5 font-display text-lg font-semibold text-navy">{study.headline}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-text">{study.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </ASection>
      ) : null}

      <ASection tone="white">
        <AHeading title="Our other services" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group rounded-3xl border border-slate-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:bg-paper-2"
            >
              <AServiceIcon name={s.icon} />
              <h3 className="mt-4 font-display text-base font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-text">{s.tagline}</p>
              <p className="mt-4 text-xs text-slate-text">From {s.from}</p>
            </Link>
          ))}
        </div>
      </ASection>
    </>
  );
}
