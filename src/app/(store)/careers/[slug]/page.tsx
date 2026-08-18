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
  return { title: `${job.title} — ${job.workplace}`, description: job.summary };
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
      address: { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow={job.department}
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
            ["Location", job.workplace],
            ["Based", job.location],
            ["Type", job.type],
            ["Salary", job.salary],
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
            About the role
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{job.about}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold tracking-tight text-cloud">
            What you would do
          </h2>
          <ul className="mt-5 space-y-3">
            {job.responsibilities.map((r) => (
              <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold tracking-tight text-cloud">
            What we are looking for
          </h2>
          <ul className="mt-5 space-y-3">
            {job.requirements.map((r) => (
              <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold tracking-tight text-cloud">
            Nice to have, genuinely optional
          </h2>
          <p className="mt-3 text-sm text-muted">Do not filter yourself out over these.</p>
          <ul className="mt-5 space-y-3">
            {job.niceToHave.map((r) => (
              <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dim" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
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
