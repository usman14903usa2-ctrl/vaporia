"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { agency } from "@/lib/agency";
import { cx } from "@/lib/format";

const nav = [
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/services/work" },
  { label: "Process", href: "/services/process" },
  { label: "Clients", href: "/services/clients" },
  { label: "Reviews", href: "/services/reviews" },
  { label: "Pricing", href: "/services/pricing" },
];

export function AgencyMark({ tone = "navy" }: { tone?: "navy" | "paper" }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--color-flame),var(--color-indigo))]">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 17l6-6 4 4 6-8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={cx(
            "block font-display text-base font-semibold tracking-tight",
            tone === "paper" ? "text-white" : "text-navy",
          )}
        >
          VapePuffs
        </span>
        <span
          className={cx(
            "mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em]",
            tone === "paper" ? "text-white/60" : "text-flame",
          )}
        >
          Commerce Studio
        </span>
      </span>
    </span>
  );
}

export function AgencyHeader() {
  const pathname = usePathname();
  // Storing the path alongside the flag closes the drawer on navigation without an effect.
  const [menu, setMenu] = useState({ open: false, path: pathname });
  const open = menu.open && menu.path === pathname;
  const setOpen = (next: boolean) => setMenu({ open: next, path: pathname });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="border-b border-slate-line bg-navy">
        <Link
          href="/"
          className="group flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center text-sm text-white/85 transition-colors hover:text-white"
        >
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
            Our own store
          </span>
          <span>
            This studio runs vapepuffs.co.uk — an independent vape retailer doing eight figures a year.
          </span>
          <span className="inline-flex items-center gap-1 font-semibold underline decoration-white/30 underline-offset-4 group-hover:decoration-white">
            Go to the shop
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </div>

      <header
        className={cx(
          "sticky top-0 z-40 border-b transition-colors duration-300",
          scrolled ? "border-slate-line bg-paper/90 backdrop-blur-xl" : "border-transparent bg-paper",
        )}
      >
        <div className="container-x flex h-18 items-center gap-6">
          <Link href="/services" aria-label={`${agency.name} home`}>
            <AgencyMark />
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Studio">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cx(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active ? "bg-navy/5 text-navy" : "text-slate-text hover:text-navy",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <Link
              href="/services/contact"
              className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-2 sm:inline-flex"
            >
              Get in touch
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy/5 lg:hidden"
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-x-0 top-0 rounded-b-4xl border-b border-slate-line bg-paper-2 p-6">
            <div className="flex items-center justify-between">
              <AgencyMark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-line text-navy"
                aria-label="Close menu"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav className="mt-6 space-y-1" aria-label="Studio mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-navy hover:bg-paper"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/services/contact"
              className="mt-4 flex justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
            >
              Get in touch
            </Link>
            <Link href="/" className="mt-4 block text-center text-sm text-slate-text underline underline-offset-4">
              Back to the VapePuffs shop
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function AgencyFooter() {
  return (
    <footer className="bg-navy text-white/70">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <AgencyMark tone="paper" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              We build eCommerce stores, and we run one ourselves. Everything we recommend has been
              tested against our own P&amp;L before it reaches your roadmap.
            </p>
            <div className="mt-7 space-y-2 text-sm">
              <a href={`mailto:${agency.email}`} className="block break-all transition-colors hover:text-white">
                {agency.email}
              </a>
              <a href={`tel:${agency.phone.replace(/\s/g, "")}`} className="block transition-colors hover:text-white">
                {agency.phone}
              </a>
              <p className="pt-2 text-white/50">{agency.addressLine}</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Studio</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Services</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  ["Storefront build", "/services/storefront-build"],
                  ["Replatform", "/services/replatform"],
                  ["Conversion", "/services/conversion-optimisation"],
                  ["Brand & design", "/services/brand-and-design"],
                  ["Headless", "/services/headless-architecture"],
                  ["Retention", "/services/retention-growth"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">VapePuffs</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  ["The shop", "/"],
                  ["About us", "/about"],
                  ["Careers", "/careers"],
                  ["Guides", "/blog"],
                  ["Privacy", "/privacy"],
                  ["Terms", "/terms"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VapePuffs Retail Ltd. Commerce Studio is a division of VapePuffs Retail Ltd.</p>
          <p>Registered in England &amp; Wales, no. 11482093.</p>
        </div>
      </div>
    </footer>
  );
}
