import type { Metadata } from "next";
import Link from "next/link";
import { jobs } from "@/lib/careers";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Primitives";
import { shortDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "We have one role open at VapePuffs: a Full Stack IT Consultant in Manchester, full-time and permanent, at £39,000.00 gross per annum.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="One role open."
        lead="Here is the position we are currently recruiting for."
        trail={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        hue={152}
      />

      <Section className="py-14">
        <ul className="space-y-4">
          {jobs.map((job) => (
            <li key={job.slug}>
              <Link
                href={`/careers/${job.slug}`}
                className="group block rounded-3xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <span className="rounded-full border border-line px-2.5 py-1 text-xs text-dim">
                      {job.employmentType}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-cloud">{job.title}</h2>
                    <p className="mt-3 text-base leading-relaxed text-muted">{job.summary}</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-cloud transition-transform group-hover:translate-x-1">
                    View role
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
                <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6 text-sm">
                  {[
                    ["Location", job.location],
                    ["Hours per week", job.hoursPerWeek],
                    ["Per hour rate", job.hourlyRate],
                    ["Gross annual pay", job.annualPay],
                    ["Closes", shortDate(job.closesAt)],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-dim">{k}</dt>
                      <dd className="mt-0.5 text-cloud">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-3xl border border-line bg-surface p-7 text-sm leading-relaxed text-muted">
          Nothing here that fits? Send a speculative application anyway — we read every one.{" "}
          <Link href="/contact" className="font-semibold text-violet-soft hover:underline">
            Get in touch
          </Link>
          .
        </div>
      </Section>
    </>
  );
}
