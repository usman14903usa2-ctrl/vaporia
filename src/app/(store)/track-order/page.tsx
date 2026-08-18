import type { Metadata } from "next";
import Link from "next/link";
import { TrackOrderForm } from "@/components/store/TrackOrderForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Track your order",
  description: "Enter your order number and email to see exactly where your VapePuffs parcel is.",
};

const stages = [
  { title: "Received", body: "Payment authorised and the age check has passed. Nothing has moved yet." },
  { title: "Picked", body: "Your items are off the shelf and in a tote. This usually happens within the hour." },
  { title: "Packed", body: "Boxed, sealed and labelled with the age-verified delivery flag." },
  { title: "With courier", body: "Scanned into the courier network. This is when your tracking email goes out." },
  { title: "Out for delivery", body: "On a van. Someone 18 or over needs to be there to sign." },
  { title: "Delivered", body: "Signed for. Your reward points post to your account at this point." },
];

export default function TrackOrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Order status"
        title="Where is my parcel?"
        lead="Order number and email address, and we will tell you exactly which stage it is at — no waiting on a reply."
        trail={[{ label: "Home", href: "/" }, { label: "Track your order" }]}
        hue={200}
      />

      <div className="container-x py-12">
        <div className="mx-auto max-w-xl">
          <TrackOrderForm />
        </div>
      </div>

      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          title="What each stage means"
          lead="Six stages, and we show you all of them rather than the vague three most couriers offer."
          align="center"
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-line bg-surface p-6">
              <span className="font-mono text-xs text-violet-soft">0{i + 1}</span>
              <h3 className="mt-2 font-display text-base font-semibold text-cloud">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-3xl border border-amber/25 bg-amber/[0.06] p-6 text-sm leading-relaxed text-amber/90">
          <strong className="font-semibold">Tracking stuck for three working days?</strong> Do not
          wait it out. Message us with your order number and we will open a claim and dispatch a
          replacement immediately, rather than making you absorb the fortnight a courier
          investigation usually takes.{" "}
          <Link href="/contact" className="underline underline-offset-4">
            Contact us
          </Link>
          .
        </div>
      </Section>
    </>
  );
}
