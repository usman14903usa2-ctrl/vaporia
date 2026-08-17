import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allSubcategoryPaths, getSubcategory } from "@/lib/categories";
import { productsBySubcategory } from "@/lib/products";
import { ShopBrowser } from "@/components/store/ShopBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import { cx } from "@/lib/format";

export function generateStaticParams() {
  return allSubcategoryPaths;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { category, subcategory } = await params;
  const found = getSubcategory(category, subcategory);
  if (!found) return { title: "Not found" };
  return {
    title: `${found.subcategory.name} — ${found.category.name}`,
    description: found.subcategory.blurb,
  };
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category, subcategory } = await params;
  const found = getSubcategory(category, subcategory);
  if (!found) notFound();

  const { category: cat, subcategory: sub } = found;
  const items = productsBySubcategory(cat.slug, sub.slug);

  return (
    <>
      <PageHeader
        eyebrow={cat.name}
        title={sub.name}
        lead={sub.blurb}
        hue={cat.hue}
        trail={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: cat.name, href: `/shop/${cat.slug}` },
          { label: sub.name },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {cat.subcategories.map((s) => (
            <Link
              key={s.slug}
              href={`/shop/${cat.slug}/${s.slug}`}
              className={cx(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                s.slug === sub.slug
                  ? "border-violet bg-violet/15 text-cloud"
                  : "border-line bg-surface text-muted hover:border-violet/50 hover:text-cloud",
              )}
            >
              {s.name}
            </Link>
          ))}
        </div>
      </PageHeader>

      <div className="container-x py-12">
        {items.length ? (
          <ShopBrowser products={items} lockedCategory={cat.slug} lockedSubcategory={sub.slug} />
        ) : (
          <div className="rounded-3xl border border-line bg-surface p-12 text-center">
            <p className="font-display text-lg font-semibold text-cloud">
              This shelf is empty right now.
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Stock rotates weekly. Try the rest of {cat.name.toLowerCase()}, or tell us what you were
              looking for and we will let you know when it lands.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href={`/shop/${cat.slug}`}
                className="rounded-full bg-cloud px-5 py-2.5 text-sm font-semibold text-ink"
              >
                All {cat.name.toLowerCase()}
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud"
              >
                Request a product
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
