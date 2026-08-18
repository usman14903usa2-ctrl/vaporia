import Link from "next/link";
import { categories } from "@/lib/categories";

export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-screen items-center overflow-hidden">
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-violet/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-x relative py-24 text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-violet-soft">ERROR 404</p>
        <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-cloud sm:text-5xl">
          That page has gone up in vapour.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
          The link is wrong, or the product has been discontinued — our stock rotates weekly and
          clearance lines do not come back. Try a category, or search for what you were after.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="rounded-full bg-gradient-to-r from-violet to-cyan px-7 py-3.5 text-sm font-semibold text-ink"
          >
            Shop everything
          </Link>
          <Link
            href="/"
            className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-cloud transition-colors hover:bg-white/5"
          >
            Back to the homepage
          </Link>
        </div>
        <div className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dim">Or start here</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/shop/${c.slug}`}
                className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-violet/50 hover:text-cloud"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
