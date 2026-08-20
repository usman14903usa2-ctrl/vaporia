import { Breadcrumbs, Eyebrow } from "@/components/ui/Primitives";

export function PageHeader({
  eyebrow,
  title,
  lead,
  trail,
  children,
  hue = 268,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  trail?: { label: string; href?: string }[];
  children?: React.ReactNode;
  /** Retained for call-site compatibility; the header is now a flat surface. */
  hue?: number;
}) {
  void hue;
  return (
    <section className="border-b border-line bg-surface/40">
      <div className="container-x py-12 sm:py-16">
        {trail ? <Breadcrumbs trail={trail} /> : null}
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-cloud sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {lead ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
