export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--color-violet),var(--color-cyan))]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 18c0-4 4-4 4-8a4 4 0 0 0-2-3.4C11 5.4 14 7 14 10c0 2.6-2 3.2-2 5a2 2 0 0 0 2 2c2.2 0 3.5-1.6 3.5-4"
            stroke="#07060b"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-semibold tracking-tight ${
          tone === "light" ? "text-navy" : "text-cloud"
        }`}
      >
        VapePuffs
      </span>
    </span>
  );
}
