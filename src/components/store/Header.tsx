"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/lib/categories";
import { storeNav, site } from "@/lib/site";
import { useStore } from "@/context/StoreProvider";
import { cx } from "@/lib/format";
import { Logo } from "@/components/store/Logo";

function CartIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 4h2l2.4 12.3a2 2 0 0 0 2 1.7h7.7a2 2 0 0 0 2-1.6L21 8H6" />
      <circle cx="10" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, wishlist, account, hydrated } = useStore();
  // Pairing each panel's flag with the path it was opened on closes them on
  // navigation without needing a setState-in-effect.
  const [panels, setPanels] = useState({ mega: false, mobile: false, path: pathname });
  const megaOpen = panels.mega && panels.path === pathname;
  const mobileOpen = panels.mobile && panels.path === pathname;
  const setMegaOpen = (next: boolean) => setPanels({ mega: next, mobile: false, path: pathname });
  const setMobileOpen = (next: boolean) => setPanels({ mega: false, mobile: next, path: pathname });
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    setMobileOpen(false);
  };

  return (
    <header
      className={cx(
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled || megaOpen ? "glass" : "border-b border-transparent bg-ink/60 backdrop-blur",
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="container-x">
        <div className="flex h-16 items-center gap-4 sm:h-18">
          <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
            <Logo />
          </Link>

          <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Primary">
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen(!megaOpen)}
              aria-expanded={megaOpen}
              className={cx(
                "flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                megaOpen ? "bg-white/8 text-cloud" : "text-muted hover:text-cloud",
              )}
            >
              Categories
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true" className={cx("transition-transform", megaOpen && "rotate-180")}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {storeNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setMegaOpen(false)}
                className={cx(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  pathname === item.href ? "text-cloud" : "text-muted hover:text-cloud",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <form onSubmit={submitSearch} className="ml-auto hidden max-w-xs flex-1 md:block" role="search">
            <label className="sr-only" htmlFor="site-search">
              Search products
            </label>
            <div className="relative">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dim">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                id="site-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search devices, liquids, coils…"
                className="w-full rounded-full border border-line bg-surface py-2 pl-10 pr-4 text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
              />
            </div>
          </form>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link
              href="/wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/8 hover:text-cloud sm:flex"
              aria-label={`Wishlist, ${wishlist.length} items`}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
              {hydrated && wishlist.length > 0 ? (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose" />
              ) : null}
            </Link>

            <Link
              href={account ? "/account" : "/login"}
              className="hidden h-10 items-center gap-2 rounded-full px-3 text-sm text-muted transition-colors hover:bg-white/8 hover:text-cloud sm:flex"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="8" r="3.6" />
                <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
              </svg>
              <span className="hidden xl:inline">{hydrated && account ? account.name.split(" ")[0] : "Sign in"}</span>
            </Link>

            <Link
              href="/cart"
              className="relative flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-cloud transition-colors hover:border-violet/60"
            >
              <CartIcon />
              <span className="tabular-nums">{hydrated ? itemCount : 0}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-cloud transition-colors hover:bg-white/8 lg:hidden"
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mega menu */}
      <div
        className={cx(
          "absolute inset-x-0 top-full hidden origin-top overflow-hidden border-b border-line bg-surface/95 backdrop-blur-xl transition-all duration-200 lg:block",
          megaOpen ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
        onMouseEnter={() => setMegaOpen(true)}
      >
        <div className="container-x grid grid-cols-4 gap-8 py-10">
          {categories.map((cat) => (
            <div key={cat.slug}>
              <Link
                href={`/shop/${cat.slug}`}
                className="group flex items-baseline gap-2 font-display text-sm font-semibold text-cloud"
              >
                {cat.name}
                <span className="text-[11px] font-normal text-dim transition-colors group-hover:text-violet-soft">
                  {cat.tagline}
                </span>
              </Link>
              <ul className="mt-3 space-y-2">
                {cat.subcategories.map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      href={`/shop/${cat.slug}/${sub.slug}`}
                      className="text-sm text-muted transition-colors hover:text-cloud"
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 rounded-2xl border border-violet/25 bg-[linear-gradient(140deg,rgba(139,92,246,0.18),rgba(34,211,238,0.08))] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-soft">
              Not sure where to start?
            </p>
            <p className="mt-2 font-display text-lg font-semibold text-cloud">
              Answer four questions, get a setup that fits.
            </p>
            <p className="mt-2 text-sm text-muted">
              Our finder asks how much you smoke, what draw you like and what you want to spend — then
              recommends one device and two liquids. No email required.
            </p>
            <Link
              href="/finder"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cloud underline decoration-violet/50 underline-offset-4 hover:decoration-violet"
            >
              Open the finder
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto border-l border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-cloud"
                aria-label="Close menu"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <form onSubmit={submitSearch} className="border-b border-line p-5" role="search">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the shop…"
                aria-label="Search products"
                className="w-full rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
              />
            </form>

            <nav className="flex-1 px-5 py-4" aria-label="Mobile">
              {categories.map((cat) => (
                <details key={cat.slug} className="border-b border-line py-2">
                  <summary className="cursor-pointer list-none py-2 font-display text-sm font-semibold text-cloud">
                    {cat.name}
                  </summary>
                  <ul className="space-y-1 pb-3 pl-3">
                    <li>
                      <Link href={`/shop/${cat.slug}`} className="block py-1.5 text-sm text-violet-soft">
                        All {cat.name.toLowerCase()}
                      </Link>
                    </li>
                    {cat.subcategories.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={`/shop/${cat.slug}/${sub.slug}`}
                          className="block py-1.5 text-sm text-muted"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <div className="mt-4 space-y-1">
                {[...storeNav, { label: "Careers", href: "/careers" }, { label: "eCommerce services", href: "/services" }].map((item) => (
                  <Link key={item.href} href={item.href} className="block py-2 text-sm text-muted">
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="border-t border-line p-5">
              <Link
                href={account ? "/account" : "/login"}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-5 py-3 text-sm font-semibold text-ink"
              >
                {account ? "Your account" : "Sign in or create an account"}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
