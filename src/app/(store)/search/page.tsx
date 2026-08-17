import type { Metadata } from "next";
import Link from "next/link";
import { searchProducts } from "@/lib/products";
import { categories } from "@/lib/categories";
import { ProductCard } from "@/components/store/ProductCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { pluralise } from "@/lib/format";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the VapePuffs catalogue by product, brand or category.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = searchProducts(q);

  return (
    <>
      <PageHeader
        eyebrow="Search"
        title={q ? `Results for “${q}”` : "Search the shop"}
        lead={
          q
            ? `${pluralise(results.length, "product")} matched your search.`
            : "Search across every product, brand and category we stock."
        }
        trail={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />

      <div className="container-x py-12">
        {results.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-line bg-surface p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-cloud">
              {q ? "No products matched that." : "Type something to get started."}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Try a brand name, a flavour, or something broad like &ldquo;pod&rdquo; or
              &ldquo;coil&rdquo;. Or start from a category below.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/shop/${c.slug}`}
                  className="rounded-full border border-line bg-surface-2 px-4 py-2 text-sm text-muted transition-colors hover:border-violet/50 hover:text-cloud"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
