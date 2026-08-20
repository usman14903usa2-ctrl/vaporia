import type { Metadata } from "next";
import Link from "next/link";
import { agency } from "@/lib/agency";
import { EnquiryForm } from "@/components/agency/EnquiryForm";
import { AButton, ACard, AHero, AHeading, ASection } from "@/components/agency/Ui";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Start a project with VapePuffs Commerce Studio. Tell us what is not working and we will tell you whether we can help.",
};

const expectations = [
  {
    t: "A person replies within a working day",
    d: "From whoever would actually work on the project. Not an account manager, not an automated sequence.",
  },
  {
    t: "A thirty-minute call, no deck",
    d: "We ask questions and you talk. We will not present at you, and we will not send a capability deck before we understand the problem.",
  },
  {
    t: "An honest answer about fit",
    d: "Some first calls end with us saying you do not need an agency yet, or that we are the wrong one. We would rather be the studio you come back to.",
  },
  {
    t: "A written proposal, if it fits",
    d: "Fixed scope, fixed price, phase by phase, within a week of the call. Plus client references you can talk to without us in the room.",
  },
];

export default function AgencyContactPage() {
  return (
    <>
      <AHero
        eyebrow="Get in touch"
        title="Tell us what is not working."
        lead="You do not need a brief, a budget sign-off or a tidy story. The most useful first calls we have are the ones where somebody describes a mess."
        trail={[{ label: "Studio", href: "/services" }, { label: "Get in touch" }]}
      >
        <div className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
          <a href={`mailto:${agency.email}`} className="group">
            <span className="block text-xs uppercase tracking-[0.16em] text-slate-text">Email</span>
            <span className="mt-1 block break-all font-display text-lg font-semibold text-navy group-hover:text-flame">
              {agency.email}
            </span>
          </a>
          <a href={`tel:${agency.phone.replace(/\s/g, "")}`} className="group">
            <span className="block text-xs uppercase tracking-[0.16em] text-slate-text">Phone</span>
            <span className="mt-1 block font-display text-lg font-semibold text-navy group-hover:text-flame">
              {agency.phone}
            </span>
          </a>
          <div>
            <span className="block text-xs uppercase tracking-[0.16em] text-slate-text">Studio</span>
            <span className="mt-1 block text-sm text-navy">{agency.addressLine}</span>
          </div>
        </div>
      </AHero>

      <ASection tone="white">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <EnquiryForm />

          <aside className="space-y-5 lg:sticky lg:top-28">
            <ACard className="p-7">
              <h2 className="font-display text-lg font-semibold text-navy">What happens next</h2>
              <ol className="mt-6 space-y-5">
                {expectations.map((e, i) => (
                  <li key={e.t} className="flex gap-4">
                    <span className="font-mono text-xs text-flame">0{i + 1}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-navy">{e.t}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-text">{e.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </ACard>

            <ACard className="p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-text">
                What to include
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-text">
                <li>Your current store URL, if you have one.</li>
                <li>What is not working, in your own words.</li>
                <li>Any budget or timing constraint we should know about.</li>
                <li>Anything you have already tried.</li>
              </ul>
            </ACard>

            <ACard className="bg-navy p-7 text-white">
              <h2 className="font-display text-lg font-semibold">Current availability</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                We run a small number of projects at a time, so availability changes. Tell us your
                timing in the form and we will come back with honest dates rather than an optimistic
                one.
              </p>
            </ACard>

            <div className="rounded-3xl border border-slate-line bg-paper p-7 text-sm leading-relaxed text-slate-text">
              Looking for the vape shop rather than the studio?{" "}
              <Link href="/" className="font-semibold text-navy underline decoration-flame/40 underline-offset-4 hover:decoration-flame">
                vapepuffs.co.uk is this way
              </Link>
              .
            </div>
          </aside>
        </div>
      </ASection>

      <ASection tone="navy">
        <AHeading
          eyebrow="No obligation"
          title="Not ready to talk to an agency?"
          lead="Fair enough. Two things you can take without speaking to anybody."
          tone="light"
          align="center"
        />
        <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-7">
            <h3 className="font-display text-base font-semibold text-white">See our work</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
  How we approach the work, and why there are no invented metrics on this
              site.
            </p>
            <AButton href="/services/work" variant="light" className="mt-6">
              Our work
            </AButton>
          </div>
          <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-7">
            <h3 className="font-display text-base font-semibold text-white">Look at our own store</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              The best portfolio piece we have is the one we run ourselves, and you can poke at every
              part of it right now.
            </p>
            <AButton href="/" variant="light" className="mt-6">
              Visit VapePuffs
            </AButton>
          </div>
        </div>
      </ASection>
    </>
  );
}
