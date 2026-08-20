"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreProvider";

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-5"
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-auto flex animate-rise items-center gap-4 rounded-full border border-line bg-surface-2/95 py-3 pl-5 pr-3 shadow-[0_20px_50px_-18px_rgba(15,19,32,0.22)] backdrop-blur">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint/20 text-mint" aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M4 12.5l5.5 5.5L20 7" />
          </svg>
        </span>
        <span className="text-sm text-cloud">{toast}</span>
        <Link
          href="/cart"
          className="rounded-full bg-cloud px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-cloud/85"
        >
          View basket
        </Link>
      </div>
    </div>
  );
}
