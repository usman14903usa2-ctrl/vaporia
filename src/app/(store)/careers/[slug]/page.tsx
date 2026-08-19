import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJob, jobs } from "@/lib/careers";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button, Section } from "@/components/ui/Primitives";
import { JobApplyForm } from "@/components/store/JobApplyForm";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Role not found" };
  return { title: `${job.title} — ${job.location}`, description: job.summary };
}

function DutyList({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.postedAt,
    validThrough: job.closesAt,
    employmentType: "FULL_TIME",
    hiringOrganization: { "@type": "Organization", name: "VapePuffs" },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "GB" },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "GBP",
      value: {
        "@type": "QuantitativeValue",
        value: 20,
        unitText: "HOUR",
      },
    },
    workHours: `${job.hoursPerWeek} hours per week`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow="Careers"
        title={job.title}
        lead={job.summary}
        hue={152}
        trail={[
          { label: "Home", href: "/" },
          { label: "Careers", href: "/careers" },
          { label: job.title },
        ]}
      >
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {[
            ["Location", job.location],
            ["Employment type", job.employmentType],
            ["Per hour rate", job.hourlyRate],
            ["Hours per week", job.hoursPerWeek],
            ["Gross annual pay", job.annualPay],
            ["Closes", formatDate(job.closesAt)],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-[0.16em] text-dim">{k}</dt>
              <dd className="mt-1 text-sm font-medium text-cloud">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <Button href="#apply">Apply for this role</Button>
        </div>
      </PageHeader>

      <div className="container-x max-w-3xl py-14">
        <section>
          <h2 className="font-display text-xl font-semibold tracking-tight text-cloud">
            Role purpose
          </h2>
          {job.purpose.map((p) => (
            <p key={p.slice(0, 40)} className="mt-4 text-base leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold tracking-tight text-cloud">
            Key duties and responsibilities
          </h2>
          <DutyList items={job.duties} dot="bg-mint" />
        </section>

        <section className="mt-14 border-t border-line pt-12">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">
            Person specification
          </h2>

          <div className="mt-8">
            <h3 className="font-display text-lg font-semibold text-cloud">Qualifications</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-soft">
              Essential
            </p>
            <DutyList items={job.qualifications} dot="bg-violet" />
          </div>

          <div className="mt-10">
            <h3 className="font-display text-lg font-semibold text-cloud">
              Technical knowledge and experience
            </h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-soft">
              Essential
            </p>
            <DutyList items={job.technicalEssential} dot="bg-violet" />
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
              Desirable
            </p>
            <DutyList items={job.technicalDesirable} dot="bg-cyan" />
          </div>

          <div className="mt-10">
            <h3 className="font-display text-lg font-semibold text-cloud">Skills and competencies</h3>
            <DutyList items={job.skills} dot="bg-mint" />
          </div>

          <div className="mt-10">
            <h3 className="font-display text-lg font-semibold text-cloud">Personal attributes</h3>
            <DutyList items={job.attributes} dot="bg-dim" />
          </div>
        </section>
      </div>

      <Section id="apply" className="border-t border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
              Apply for {job.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              No cover letter required. We would rather have three honest sentences about why this
              role than a page of formalities.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Tell us about any adjustment you need at any stage — it will not count against you.
            </p>
          </div>
          <JobApplyForm jobTitle={job.title} />
        </div>
      </Section>
    </>
  );
}
