import type { Metadata } from "next";
import { ProductFinder } from "@/components/store/ProductFinder";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Find your setup",
  description:
    "Answer four questions about how much you smoke, the draw you like and your budget — and we will recommend a device and a nicotine strength.",
};

export default function FinderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guided finder"
        title="Four questions. One setup that fits."
        lead="No email required, nothing stored. This is the same set of questions our advisors ask on the phone, in the same order and for the same reasons."
        trail={[{ label: "Home", href: "/" }, { label: "Find your setup" }]}
        hue={152}
      />

      <div className="container-x py-14">
        <ProductFinder />
      </div>

      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          title="Why we ask these four"
          lead="Every other decision — flavour, colour, brand — is preference. These four are the ones that determine whether the thing works for you."
          align="center"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Consumption sets strength",
              d: "Get this wrong and nothing else matters. Too low and you will chain-vape and still feel unsatisfied; too high and you will feel lightheaded and put it down.",
            },
            {
              t: "Draw sets the hardware",
              d: "A mouth-to-lung draw needs a higher-resistance coil and a tighter airflow. A direct-lung draw needs the opposite. This is the fork in the road.",
            },
            {
              t: "Effort sets the format",
              d: "Disposables, pods, mods and rebuildables sit on a ladder of convenience against control. There is no correct rung, only the one you will actually use.",
            },
            {
              t: "Budget sets the shelf",
              d: "We will not upsell you. A £35 pod system outperforms a £90 mod for most people switching from cigarettes, and we would rather say that than sell the mod.",
            },
          ].map((c) => (
            <div key={c.t} className="rounded-3xl border border-line bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-cloud">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
