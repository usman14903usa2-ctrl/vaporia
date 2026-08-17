import Link from "next/link";

export function AgencyBanner() {
  return (
    <div className="relative z-50 overflow-hidden border-b border-white/10 bg-[linear-gradient(100deg,#4c1d95,#0e7490_48%,#065f46)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.08) 0 12px, transparent 12px 30px)",
        }}
        aria-hidden="true"
      />
      <Link
        href="/services"
        className="group relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center text-sm text-white transition-colors hover:bg-white/5"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          VapePuffs Commerce Studio
        </span>
        <span className="font-medium">
          We build your eCommerce store — design, build and launch in 11 weeks.
        </span>
        <span className="inline-flex items-center gap-1 font-semibold underline decoration-white/40 underline-offset-4 transition-all group-hover:decoration-white">
          See what we do
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </Link>
    </div>
  );
}
