import Link from "next/link";
import { cx } from "@/lib/format";

/* --------------------------------------------------------------- sections */

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cx("py-16 sm:py-24", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "violet" }: { children: React.ReactNode; tone?: string }) {
  return (
    <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ background: `var(--color-${tone})` }}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cx(
        "mb-10 flex flex-col gap-5 sm:mb-14",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className={cx(align === "center" ? "max-w-2xl" : "max-w-2xl")}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-cloud sm:text-4xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 text-base leading-relaxed text-muted">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- buttons */

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary:
    "bg-gradient-to-r from-violet to-cyan text-ink shadow-[0_10px_30px_-10px_rgba(139,92,246,0.8)] hover:shadow-[0_14px_38px_-10px_rgba(34,211,238,0.7)] hover:-translate-y-0.5",
  ghost: "text-cloud hover:bg-white/8",
  outline: "border border-line text-cloud hover:border-violet/60 hover:bg-white/5",
  light: "bg-cloud text-ink hover:bg-white",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const cls = cx(buttonBase, variants[variant], sizes[size], className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/* ----------------------------------------------------------------- badges */

const badgeTones: Record<string, string> = {
  Bestseller: "bg-violet/15 text-violet-soft border-violet/30",
  New: "bg-cyan/15 text-cyan border-cyan/30",
  "Staff pick": "bg-mint/15 text-mint border-mint/30",
  "Award winner": "bg-amber/15 text-amber border-amber/30",
  "Editor's choice": "bg-amber/15 text-amber border-amber/30",
  "Final sale": "bg-rose/15 text-rose border-rose/30",
  "Best for beginners": "bg-mint/15 text-mint border-mint/30",
  "Budget pick": "bg-cyan/15 text-cyan border-cyan/30",
  "Value pick": "bg-cyan/15 text-cyan border-cyan/30",
  "Best value": "bg-cyan/15 text-cyan border-cyan/30",
  Essential: "bg-white/10 text-cloud border-white/20",
};

export function Badge({ children, className }: { children: string; className?: string }) {
  const tone =
    badgeTones[children] ??
    (children.toLowerCase().includes("off") || children.includes("Save")
      ? "bg-rose/15 text-rose border-rose/30"
      : "bg-white/10 text-cloud border-white/15");
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide",
        tone,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Pill({
  children,
  active,
  className,
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-violet bg-violet/15 text-cloud"
          : "border-line bg-surface text-muted hover:border-violet/50 hover:text-cloud",
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ stars */

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <defs>
              <linearGradient id={`st-${i}-${Math.round(rating * 10)}`}>
                <stop offset={`${fill * 100}%`} stopColor="var(--color-amber)" />
                <stop offset={`${fill * 100}%`} stopColor="rgba(255,255,255,0.16)" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#st-${i}-${Math.round(rating * 10)})`}
              d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9 4.8 17.6l1-5.8L1.6 7.7l5.8-.8z"
            />
          </svg>
        );
      })}
    </span>
  );
}

/* ------------------------------------------------------------------ cards */

export function Card({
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
        "rounded-3xl border border-line bg-surface",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:border-violet/40",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <div className="font-display text-3xl font-semibold text-gradient sm:text-4xl">{value}</div>
      <div className="mt-2 text-sm text-muted">{label}</div>
    </div>
  );
}

export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-dim">
        {trail.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-cloud">
                {item.label}
              </Link>
            ) : (
              <span className="text-muted">{item.label}</span>
            )}
            {i < trail.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Avatar({ initials, hue = 268, size = 44 }: { initials: string; hue?: number; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(140deg, hsl(${hue} 70% 45%), hsl(${(hue + 50) % 360} 70% 32%))`,
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
