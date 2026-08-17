import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/categories";
import { productsByCategory, productsBySubcategory } from "@/lib/products";
import { ShopBrowser } from "@/components/store/ShopBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Primitives";
import { ProductArt } from "@/components/ui/ProductArt";
import { pluralise } from "@/lib/format";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Category not found" };
  return {
    title: cat.name,
    description: cat.description.slice(0, 155),
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const items = productsByCategory(cat.slug);

  return (
    <>
      <PageHeader
        eyebrow={cat.tagline}
        title={cat.name}
        lead={cat.description}
        hue={cat.hue}
        trail={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: cat.name }]}
      />

      <Section className="py-12 sm:py-14">
        <SectionHeading
          title={`${cat.subcategories.length} shelves in ${cat.name.toLowerCase()}`}
          lead="Pick a shelf to narrow things down, or scroll on to browse the whole category."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cat.subcategories.map((sub) => {
            const count = productsBySubcategory(cat.slug, sub.slug).length;
            return (
              <Link
                key={sub.slug}
                href={`/shop/${cat.slug}/${sub.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-violet/40"
              >
                <ProductArt hue={cat.hue + cat.subcategories.indexOf(sub) * 18} icon={cat.icon} className="aspect-16/10 w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold text-cloud">{sub.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{sub.blurb}</p>
                  <span className="mt-4 text-xs text-dim">{pluralise(count, "product")}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <div className="container-x border-t border-line py-12">
        <ShopBrowser products={items} lockedCategory={cat.slug} />
      </div>
    </>
  );
}
