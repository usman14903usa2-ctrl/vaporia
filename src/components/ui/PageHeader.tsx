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
  hue?: number;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute -left-32 -top-40 h-[28rem] w-[28rem] rounded-full blur-[110px]"
        style={{ background: `hsl(${hue} 80% 55% / 0.18)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-52 h-[24rem] w-[24rem] rounded-full blur-[110px]"
        style={{ background: `hsl(${(hue + 60) % 360} 80% 55% / 0.12)` }}
        aria-hidden="true"
      />
      <div className="container-x relative py-12 sm:py-16">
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
