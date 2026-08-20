import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { getCategory, getSubcategory } from "@/lib/categories";
import { faqGroups } from "@/lib/faq";
import { ProductGallery, ProductPurchase } from "@/components/store/ProductPurchase";
import { ProductCard } from "@/components/store/ProductCard";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs, Section, SectionHeading } from "@/components/ui/Primitives";
import { money } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.short,
    openGraph: { title: product.name, description: product.short },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const cat = getCategory(product.category);
  const sub = getSubcategory(product.category, product.subcategory);
  const related = relatedProducts(product, 4);
  const usageFaqs = faqGroups.find((g) => g.slug === "products-usage")!.items.slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: product.brand },
    description: product.short,
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "GBP",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-x pt-8">
        <Breadcrumbs
          trail={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: cat?.name ?? "", href: `/shop/${product.category}` },
            { label: sub?.subcategory.name ?? "", href: `/shop/${product.category}/${product.subcategory}` },
            { label: product.name },
          ]}
        />
      </div>

      <section className="container-x grid gap-10 pb-16 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductGallery product={product} />
        </div>
        <ProductPurchase product={product} />
      </section>

      {/* ------------------------------------------------------- description */}
      <Section className="border-t border-line bg-surface/30">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">
              About the {product.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">{product.description}</p>

            <h3 className="mt-10 font-display text-lg font-semibold text-cloud">What you get</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed text-muted">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-mint" aria-hidden="true">
                    <path d="M4 12.5l5.5 5.5L20 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            {sub ? (
              <div className="mt-10 rounded-3xl border border-violet/25 bg-violet/[0.06] p-6">
                <h3 className="font-display text-base font-semibold text-cloud">
                  About {sub.subcategory.name.toLowerCase()}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{sub.subcategory.blurb}</p>
                <Link
                  href={`/shop/${product.category}/${product.subcategory}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-soft hover:underline"
                >
                  Browse the whole shelf
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            ) : null}
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">Specification</h2>
            <dl className="mt-5 overflow-hidden rounded-3xl border border-line">
              {product.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`flex justify-between gap-6 px-5 py-4 text-sm ${
                    i % 2 ? "bg-surface" : "bg-surface-2"
                  }`}
                >
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="text-right font-medium text-cloud">{spec.value}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-6 bg-surface px-5 py-4 text-sm">
                <dt className="text-muted">SKU</dt>
                <dd className="font-mono text-right text-cloud">
                  VP-{product.id.toUpperCase()}-{product.hue}
                </dd>
              </div>
            </dl>

            <div className="mt-8 rounded-3xl border border-line bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-cloud">Delivery &amp; returns</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                <li>
                  <strong className="text-cloud">Standard tracked, {money(2.95)}</strong> — 2 to 3 working
                  days. Free over {money(25)}.
                </li>
                <li>
                  <strong className="text-cloud">Next day, {money(4.95)}</strong> — order before 15:00 on a
                  working day.
                </li>
                <li>
                  <strong className="text-cloud">Signature required</strong> — every nicotine order needs an
                  age-verified signature from someone 18 or over.
                </li>
                <li>
                  <strong className="text-cloud">30-day returns</strong> on unopened items.{" "}
                  {product.badges.includes("Final sale")
                    ? "This item is final sale and cannot be returned."
                    : "Opened liquid and used coils are excluded."}
                </li>
              </ul>
              <Link href="/shipping" className="mt-5 inline-block text-sm font-semibold text-violet-soft hover:underline">
                Full delivery information
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------- reviews */}
      <Section id="reviews">
        <SectionHeading title="Reviews" />
        <div className="rounded-3xl border border-line bg-surface p-10 text-center">
          <p className="font-display text-lg font-semibold text-cloud">
            No reviews for this product yet
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
            Reviews will appear here once customers who bought this product have left them. If you
            have used it, we would like to hear what you thought.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud transition-colors hover:border-violet/60"
          >
            Leave a review
          </Link>
        </div>
      </Section>

      {/* --------------------------------------------------------------- faq */}
      <Section className="border-t border-line bg-surface/30">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-cloud">
              Questions about using this
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The four that come up most often on products in this category. There are another thirty in
              the full FAQ.
            </p>
            <Link href="/faq" className="mt-5 inline-block text-sm font-semibold text-violet-soft hover:underline">
              Full FAQ
            </Link>
          </div>
          <Accordion items={usageFaqs} />
        </div>
      </Section>

      {/* ----------------------------------------------------------- related */}
      <Section>
        <SectionHeading title="Goes well with this" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
