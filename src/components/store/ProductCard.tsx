"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { ProductArt } from "@/components/ui/ProductArt";
import { Badge, Stars } from "@/components/ui/Primitives";
import { money, cx } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(product.slug);
  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;

  const defaults = Object.fromEntries(product.options.map((o) => [o.label, o.values[0]]));

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_24px_60px_-30px_rgba(139,92,246,0.6)]">
      <Link href={`/product/${product.slug}`} className="relative block">
        <ProductArt
          hue={product.hue}
          icon={product.icon}
          className={cx("w-full", compact ? "aspect-4/3" : "aspect-square")}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount > 0 ? <Badge>{`-${discount}%`}</Badge> : null}
          {product.badges.slice(0, 1).map((b) => (
            <Badge key={b}>{b}</Badge>
          ))}
        </div>
        {product.stock < 30 ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-amber backdrop-blur">
            Only {product.stock} left
          </span>
        ) : null}
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(product.slug)}
        aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} for later`}
        aria-pressed={wished}
        className={cx(
          "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition-colors",
          wished
            ? "border-rose/50 bg-rose/20 text-rose"
            : "border-white/15 bg-ink/50 text-cloud hover:border-rose/50 hover:text-rose",
        )}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dim">{product.brand}</p>
        <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-cloud">
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{product.short}</p>

        <div className="mt-3 flex items-center gap-2 text-xs text-dim">
          <Stars rating={product.rating} />
          <span>
            {product.rating.toFixed(1)} · {product.reviewCount}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <span className="font-display text-xl font-semibold text-cloud">{money(product.price)}</span>
            {product.compareAt ? (
              <span className="ml-2 text-sm text-dim line-through">{money(product.compareAt)}</span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, 1, defaults)}
            className="relative z-10 rounded-full border border-line bg-surface-2 px-4 py-2 text-xs font-semibold text-cloud transition-colors hover:border-violet hover:bg-violet hover:text-ink"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, columns = 4 }: { products: Product[]; columns?: 3 | 4 }) {
  return (
    <div
      className={cx(
        "grid gap-5 sm:grid-cols-2 lg:gap-6",
        columns === 4 ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3",
      )}
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
