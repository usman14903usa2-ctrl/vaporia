import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { getCategory, getSubcategory } from "@/lib/categories";
import { reviewsFor, ratingBreakdown } from "@/lib/reviews";
import { faqGroups } from "@/lib/faq";
import { ProductGallery, ProductPurchase } from "@/components/store/ProductPurchase";
import { ProductCard } from "@/components/store/ProductCard";
import { Accordion } from "@/components/ui/Accordion";
import { Avatar, Badge, Breadcrumbs, Section, SectionHeading, Stars } from "@/components/ui/Primitives";
import { money, shortDate } from "@/lib/format";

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
  const reviews = reviewsFor(product.slug, 5);
  const breakdown = ratingBreakdown(product.rating, product.reviewCount);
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
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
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
        <SectionHeading
          eyebrow="Verified reviews"
          title={`${product.rating.toFixed(1)} out of 5, from ${product.reviewCount} reviews`}
          lead="Only customers who bought the product from us can leave a review, and we never remove one for being negative."
        />

        <div className="grid gap-10 lg:grid-cols-[20rem_1fr]">
          <div className="rounded-3xl border border-line bg-surface p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl font-semibold text-cloud">
                {product.rating.toFixed(1)}
              </span>
              <div>
                <Stars rating={product.rating} size={16} />
                <p className="mt-1 text-xs text-dim">{product.reviewCount} reviews</p>
              </div>
            </div>
            <ul className="mt-6 space-y-2.5">
              {breakdown.map((row) => (
                <li key={row.stars} className="flex items-center gap-3 text-xs text-dim">
                  <span className="w-8 shrink-0">{row.stars}★</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                    <span
                      className="block h-full rounded-full bg-amber"
                      style={{ width: `${(row.count / product.reviewCount) * 100}%` }}
                    />
                  </span>
                  <span className="w-10 text-right tabular-nums">{row.count}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-dim">
              Reviews are collected by email fourteen days after delivery, which is long enough for a
              first impression to become an opinion.
            </p>
          </div>

          <div className="space-y-4">
            {reviews.map((r, i) => (
              <article key={`${r.author}-${i}`} className="rounded-3xl border border-line bg-surface p-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Avatar initials={r.initials} hue={product.hue + i * 40} size={40} />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-cloud">{r.author}</span>
                      {r.verified ? <Badge>Verified purchase</Badge> : null}
                    </div>
                    <p className="mt-0.5 text-xs text-dim">
                      {r.location} · {shortDate(r.date)}
                    </p>
                  </div>
                  <Stars rating={r.rating} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-cloud">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
              </article>
            ))}
            <p className="pt-2 text-sm text-dim">
              Showing 5 of {product.reviewCount}.{" "}
              <Link href="/contact" className="text-violet-soft hover:underline">
                Bought this? Leave a review.
              </Link>
            </p>
          </div>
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
