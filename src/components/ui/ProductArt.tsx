import { cx } from "@/lib/format";

type Icon = "device" | "disposable" | "bottle" | "coil" | "accessory" | "bundle";

/* Single-colour silhouettes: depth comes from fill opacity, not gradients. */
const shapes: Record<Icon, React.ReactNode> = {
  device: (
    <>
      <rect x="70" y="46" width="60" height="118" rx="16" fillOpacity="0.85" />
      <rect x="82" y="30" width="36" height="24" rx="9" fillOpacity="0.45" />
      <rect x="82" y="66" width="36" height="42" rx="7" fillOpacity="1" />
      <rect x="88" y="122" width="24" height="6" rx="3" fillOpacity="1" />
      <circle cx="100" cy="146" r="7" fillOpacity="1" />
    </>
  ),
  disposable: (
    <>
      <rect x="76" y="34" width="48" height="140" rx="20" fillOpacity="0.85" />
      <path d="M88 34h24v-8a8 8 0 0 0-8-8h-8a8 8 0 0 0-8 8z" fillOpacity="0.45" />
      <rect x="86" y="60" width="28" height="70" rx="10" fillOpacity="1" />
      <rect x="86" y="146" width="28" height="5" rx="2.5" fillOpacity="1" />
    </>
  ),
  bottle: (
    <>
      <rect x="88" y="20" width="24" height="26" rx="6" fillOpacity="0.45" />
      <path
        d="M78 62c0-9 6-14 14-16v-6h16v6c8 2 14 7 14 16v92a16 16 0 0 1-16 16H94a16 16 0 0 1-16-16z"
        fillOpacity="0.85"
      />
      <rect x="86" y="88" width="28" height="52" rx="6" fillOpacity="1" />
    </>
  ),
  coil: (
    <>
      <ellipse cx="100" cy="60" rx="40" ry="16" fillOpacity="0.55" />
      <path d="M60 60v66c0 9 18 16 40 16s40-7 40-16V60z" fillOpacity="0.85" />
      <ellipse cx="100" cy="60" rx="24" ry="9" fillOpacity="1" />
      <rect x="88" y="142" width="24" height="26" rx="5" fillOpacity="0.45" />
    </>
  ),
  accessory: (
    <>
      <rect x="72" y="34" width="56" height="130" rx="12" fillOpacity="0.85" />
      <rect x="88" y="24" width="24" height="12" rx="4" fillOpacity="0.45" />
      <rect x="82" y="60" width="36" height="12" rx="4" fillOpacity="1" />
      <path d="M96 96l14 0-8 18 12 0-20 26 6-22-10 0z" fillOpacity="1" />
    </>
  ),
  bundle: (
    <>
      <rect x="42" y="70" width="48" height="98" rx="12" fillOpacity="0.55" />
      <rect x="98" y="52" width="42" height="116" rx="14" fillOpacity="0.85" />
      <rect x="146" y="92" width="26" height="76" rx="10" fillOpacity="0.45" />
      <rect x="106" y="76" width="26" height="42" rx="6" fillOpacity="1" />
      <rect x="54" y="92" width="24" height="30" rx="5" fillOpacity="1" />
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
  return (
    <div
      className={cx("relative overflow-hidden", className)}
      style={{ background: `hsl(${hue} 46% 92%)` }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <g fill={`hsl(${hue} 52% 42%)`}>{shapes[icon]}</g>
      </svg>
    </div>
  );
}
