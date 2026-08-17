import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products";
import { categories } from "@/lib/categories";
import { ShopBrowser } from "@/components/store/ShopBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductArt } from "@/components/ui/ProductArt";

export const metadata: Metadata = {
  title: "Shop all products",
  description:
    "Every device, disposable, e-liquid, coil and accessory VapePuffs stocks — filterable by category, brand, price and rating.",
};

type Sort = "featured" | "newest" | "price-asc" | "price-desc" | "rating";
const validSorts: Sort[] = ["featured", "newest", "price-asc", "price-desc", "rating"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string }>;
}) {
  const { sort } = await searchParams;
  const initialSort = validSorts.includes(sort as Sort) ? (sort as Sort) : "featured";

  return (
    <>
      <PageHeader
        eyebrow="The shop"
        title="Everything we stock, in one place"
        lead={`All ${products.length} products across six categories. Filter by brand, price or rating — or start from a category if you know roughly what you are after.`}
        trail={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      >
        <div className="mt-8 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className="group flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-surface p-2 pr-5 transition-colors hover:border-violet/50"
            >
              <ProductArt hue={cat.hue} icon={cat.icon} className="h-12 w-12 rounded-xl" />
              <span className="whitespace-nowrap text-sm font-medium text-cloud">{cat.name}</span>
            </Link>
          ))}
        </div>
      </PageHeader>

      <div className="container-x py-12">
        <ShopBrowser products={products} initialSort={initialSort} />
      </div>
    </>
  );
}
