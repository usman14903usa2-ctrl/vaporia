import Link from "next/link";
import { cx } from "@/lib/format";

export function ASection({
  children,
  className,
  id,
  tone = "paper",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "white" | "navy";
}) {
  return (
    <section
      id={id}
      className={cx(
        "py-16 sm:py-24",
        tone === "white" && "bg-paper-2",
        tone === "navy" && "bg-navy text-white",
        className,
      )}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

export function AEyebrow({ children, tone = "flame" }: { children: React.ReactNode; tone?: "flame" | "indigo" | "light" }) {
  return (
    <p
      className={cx(
        "mb-4 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em]",
        tone === "light" ? "text-white/60" : tone === "indigo" ? "text-indigo" : "text-flame",
      )}
    >
      <span
        className={cx(
          "inline-block h-px w-6",
          tone === "light" ? "bg-white/40" : tone === "indigo" ? "bg-indigo" : "bg-flame",
        )}
      />
      {children}
    </p>
  );
}

export function AHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  action,
  tone = "navy",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  tone?: "navy" | "light";
}) {
  const light = tone === "light";
  return (
    <div
      className={cx(
        "mb-12 flex flex-col gap-5 sm:mb-16",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className="max-w-2xl">
        {eyebrow ? <AEyebrow tone={light ? "light" : "flame"}>{eyebrow}</AEyebrow> : null}
        <h2
          className={cx(
            "font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]",
            light ? "text-white" : "text-navy",
          )}
        >
          {title}
        </h2>
        {lead ? (
          <p className={cx("mt-5 text-base leading-relaxed", light ? "text-white/70" : "text-slate-text")}>
            {lead}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function AButton({
  href,
  children,
  variant = "solid",
  size = "md",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "flame" | "light";
  size?: "md" | "lg";
  className?: string;
}) {
  const variants = {
    solid: "bg-navy text-white hover:bg-navy-2",
    flame: "bg-flame text-white hover:brightness-110",
    outline: "border border-navy/20 text-navy hover:border-navy/50 hover:bg-navy/[0.03]",
    light: "bg-white text-navy hover:bg-white/90",
  };
  const sizes = { md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" };
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function ACard({
  children,
  className,
  hover = false,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-3xl border border-slate-line bg-paper-2",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-[0_24px_60px_-30px_rgba(11,16,32,0.3)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function AStat({ value, label, tone = "navy" }: { value: string; label: string; tone?: "navy" | "light" }) {
  const light = tone === "light";
  return (
    <div className={cx("rounded-2xl border p-6", light ? "border-white/12 bg-white/[0.04]" : "border-slate-line bg-paper-2")}>
      <div className={cx("font-display text-3xl font-semibold sm:text-4xl", light ? "text-white" : "text-navy")}>
        {value}
      </div>
      <div className={cx("mt-2 text-sm", light ? "text-white/60" : "text-slate-text")}>{label}</div>
    </div>
  );
}

export function AAvatar({ initials, hue = 12, size = 44 }: { initials: string; hue?: number; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(140deg, hsl(${hue} 75% 52%), hsl(${(hue + 40) % 360} 65% 38%))`,
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function AStars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 20 20" aria-hidden="true">
          <path
            fill={i <= rating ? "var(--color-flame)" : "rgba(11,16,32,0.15)"}
            d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9 4.8 17.6l1-5.8L1.6 7.7l5.8-.8z"
          />
        </svg>
      ))}
    </span>
  );
}

export function ACrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-slate-text/70">
        {trail.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-navy">
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-text">{item.label}</span>
            )}
            {i < trail.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function AHero({
  eyebrow,
  title,
  lead,
  trail,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  trail?: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-line bg-paper-2">
      <div
        className="pointer-events-none absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full bg-flame/10 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-indigo/10 blur-[110px]"
        aria-hidden="true"
      />
      <div className="container-x relative py-14 sm:py-20">
        {trail ? <ACrumbs trail={trail} /> : null}
        {eyebrow ? <AEyebrow>{eyebrow}</AEyebrow> : null}
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lead ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-text">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

const serviceIcons: Record<string, React.ReactNode> = {
  build: <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />,
  migrate: <path d="M4 8h11M11 4l4 4-4 4M20 16H9M13 12l-4 4 4 4" />,
  cro: <path d="M4 19h16M7 19v-6M12 19V6M17 19v-9" />,
  brand: <path d="M12 3l2.6 6.2 6.4.5-4.9 4.2 1.5 6.1L12 16.7 6.4 20l1.5-6.1L3 9.7l6.4-.5z" />,
  headless: <path d="M5 7h6v6H5zM13 11h6v6h-6zM11 10h2M8 13v3h5" />,
  growth: <path d="M4 18l5-5 3 3 8-8M15 8h5v5" />,
};

export function AServiceIcon({ name }: { name: string }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy/[0.05] text-navy">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {serviceIcons[name] ?? serviceIcons.build}
      </svg>
    </span>
  );
}

export function CaseArt({ hue, className }: { hue: number; className?: string }) {
  return (
    <div
      className={cx("relative overflow-hidden", className)}
      style={{
        background: `linear-gradient(140deg, hsl(${hue} 68% 58%), hsl(${(hue + 45) % 360} 55% 34%))`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <g opacity="0.28" stroke="#fff" strokeWidth="1.2" fill="none">
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx="330" cy="60" r={30 + i * 26} />
          ))}
        </g>
        <g opacity="0.9">
          <rect x="42" y="150" width="46" height="96" rx="8" fill="#fff" fillOpacity="0.35" />
          <rect x="104" y="112" width="46" height="134" rx="8" fill="#fff" fillOpacity="0.55" />
          <rect x="166" y="72" width="46" height="174" rx="8" fill="#fff" fillOpacity="0.75" />
          <rect x="228" y="38" width="46" height="208" rx="8" fill="#fff" fillOpacity="0.95" />
        </g>
        <path d="M42 132 L127 96 L189 58 L251 26" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
