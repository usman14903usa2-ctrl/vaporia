import { cx } from "@/lib/format";

type Icon = "device" | "disposable" | "bottle" | "coil" | "accessory" | "bundle";

const shapes: Record<Icon, React.ReactNode> = {
  device: (
    <>
      <rect x="70" y="46" width="60" height="118" rx="16" className="fill-white/90" />
      <rect x="82" y="30" width="36" height="24" rx="9" className="fill-white/55" />
      <rect x="82" y="66" width="36" height="42" rx="7" className="fill-black/25" />
      <rect x="88" y="122" width="24" height="6" rx="3" className="fill-black/20" />
      <circle cx="100" cy="146" r="7" className="fill-black/20" />
    </>
  ),
  disposable: (
    <>
      <rect x="76" y="34" width="48" height="140" rx="20" className="fill-white/90" />
      <path d="M88 34h24v-8a8 8 0 0 0-8-8h-8a8 8 0 0 0-8 8z" className="fill-white/55" />
      <rect x="86" y="60" width="28" height="70" rx="10" className="fill-black/20" />
      <rect x="86" y="146" width="28" height="5" rx="2.5" className="fill-black/25" />
    </>
  ),
  bottle: (
    <>
      <rect x="88" y="20" width="24" height="26" rx="6" className="fill-white/60" />
      <path
        d="M78 62c0-9 6-14 14-16v-6h16v6c8 2 14 7 14 16v92a16 16 0 0 1-16 16H94a16 16 0 0 1-16-16z"
        className="fill-white/90"
      />
      <rect x="86" y="88" width="28" height="52" rx="6" className="fill-black/25" />
    </>
  ),
  coil: (
    <>
      <ellipse cx="100" cy="60" rx="40" ry="16" className="fill-white/85" />
      <path d="M60 60v66c0 9 18 16 40 16s40-7 40-16V60z" className="fill-white/70" />
      <ellipse cx="100" cy="60" rx="24" ry="9" className="fill-black/30" />
      <path d="M64 84h72M64 100h72M64 116h72" className="stroke-black/20" strokeWidth="4" />
      <rect x="88" y="142" width="24" height="26" rx="5" className="fill-white/55" />
    </>
  ),
  accessory: (
    <>
      <rect x="72" y="34" width="56" height="130" rx="12" className="fill-white/90" />
      <rect x="88" y="24" width="24" height="12" rx="4" className="fill-white/55" />
      <rect x="82" y="60" width="36" height="12" rx="4" className="fill-black/25" />
      <rect x="82" y="82" width="36" height="60" rx="6" className="fill-black/15" />
      <path d="M96 96l14 0-8 18 12 0-20 26 6-22-10 0z" className="fill-white/80" />
    </>
  ),
  bundle: (
    <>
      <rect x="42" y="70" width="48" height="98" rx="12" className="fill-white/75" />
      <rect x="98" y="52" width="42" height="116" rx="14" className="fill-white/90" />
      <rect x="146" y="92" width="26" height="76" rx="10" className="fill-white/60" />
      <rect x="106" y="76" width="26" height="42" rx="6" className="fill-black/25" />
      <rect x="54" y="92" width="24" height="30" rx="5" className="fill-black/20" />
    </>
  ),
};

export function ProductArt({
  hue,
  icon,
  className,
  label,
}: {
  hue: number;
  icon: Icon;
  className?: string;
  label?: string;
}) {
  const id = `pa-${hue}-${icon}`;
  return (
    <div
      className={cx("relative overflow-hidden", className)}
      style={{
        background: `radial-gradient(120% 90% at 25% 15%, hsl(${hue} 78% 26%) 0%, hsl(${
          (hue + 34) % 360
        } 60% 12%) 55%, #0b0a11 100%)`,
      }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div
        className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full blur-3xl"
        style={{ background: `hsl(${hue} 90% 55% / 0.32)` }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-56 rounded-full blur-3xl"
        style={{ background: `hsl(${(hue + 60) % 360} 90% 55% / 0.22)` }}
      />
      <svg
        viewBox="0 0 200 200"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <g className="drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]" fill={`url(#${id})`}>
          {shapes[icon]}
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(0,0,0,0.5),transparent)]" />
    </div>
  );
}
