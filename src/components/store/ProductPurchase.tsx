"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { ProductArt } from "@/components/ui/ProductArt";
import { Badge, Stars } from "@/components/ui/Primitives";
import { cx, money } from "@/lib/format";
import { site } from "@/lib/site";
import type { Product } from "@/lib/products";

export function ProductGallery({ product }: { product: Product }) {
  const views = [0, 26, -22, 48];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="overflow-hidden rounded-4xl border border-line">
        <ProductArt
          hue={product.hue + views[active]}
          icon={product.icon}
          className="aspect-square w-full"
          label={`${product.name}, view ${active + 1}`}
        />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {views.map((v, i) => (
          <button
            key={v}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show view ${i + 1}`}
            aria-pressed={active === i}
            className={cx(
              "overflow-hidden rounded-2xl border transition-colors",
              active === i ? "border-violet" : "border-line hover:border-violet/50",
            )}
          >
            <ProductArt hue={product.hue + v} icon={product.icon} className="aspect-square w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductPurchase({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [selected, setSelected] = useState<Record<string, string>>(
    Object.fromEntries(product.options.map((o) => [o.label, o.values[0]])),
  );
  const [qty, setQty] = useState(1);
  const [subscribe, setSubscribe] = useState(false);

  const wished = wishlist.includes(product.slug);
  const unitPrice = subscribe ? product.price * 0.9 : product.price;
  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;

  const subscribable = ["e-liquids", "coils-and-pods"].includes(product.category);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {product.badges.map((b) => (
          <Badge key={b}>{b}</Badge>
        ))}
        {discount > 0 ? <Badge>{`-${discount}%`}</Badge> : null}
      </div>

      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-dim">{product.brand}</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-cloud sm:text-4xl">
        {product.name}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="flex items-center gap-2">
          <Stars rating={product.rating} size={15} />
          <span className="text-cloud">{product.rating.toFixed(1)}</span>
        </span>
        <a href="#reviews" className="text-muted underline decoration-line underline-offset-4 hover:text-cloud">
          {product.reviewCount} reviews
        </a>
        <span className="text-dim">·</span>
        <span className={product.stock > 20 ? "text-mint" : "text-amber"}>
          {product.stock > 20 ? "In stock" : `Only ${product.stock} left`}
        </span>
      </div>

      <p className="mt-5 text-base leading-relaxed text-muted">{product.short}</p>

      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-display text-3xl font-semibold text-cloud">{money(unitPrice)}</span>
        {product.compareAt ? (
          <span className="text-lg text-dim line-through">{money(product.compareAt)}</span>
        ) : null}
        {subscribe ? <span className="text-sm text-mint">10% subscription saving applied</span> : null}
      </div>

      {product.options.map((opt) => (
        <div key={opt.label} className="mt-7">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-dim">{opt.label}</h2>
            <span className="text-sm text-cloud">{selected[opt.label]}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {opt.values.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSelected((s) => ({ ...s, [opt.label]: v }))}
                aria-pressed={selected[opt.label] === v}
                className={cx(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  selected[opt.label] === v
                    ? "border-violet bg-violet/15 text-cloud"
                    : "border-line bg-surface text-muted hover:border-violet/50 hover:text-cloud",
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      ))}

      {subscribable ? (
        <fieldset className="mt-7 rounded-2xl border border-line bg-surface p-4">
          <legend className="px-1 text-xs font-semibold uppercase tracking-[0.18em] text-dim">
            Purchase type
          </legend>
          <div className="mt-2 space-y-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 text-sm transition-colors hover:bg-white/[0.03]">
              <input
                type="radio"
                name="purchase-type"
                checked={!subscribe}
                onChange={() => setSubscribe(false)}
                className="mt-1 accent-violet"
              />
              <span>
                <span className="block text-cloud">One-time purchase</span>
                <span className="block text-xs text-dim">{money(product.price)} · no commitment</span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl p-2 text-sm transition-colors hover:bg-white/[0.03]">
              <input
                type="radio"
                name="purchase-type"
                checked={subscribe}
                onChange={() => setSubscribe(true)}
                className="mt-1 accent-violet"
              />
              <span>
                <span className="block text-cloud">
                  Subscribe &amp; save 10% <span className="text-mint">— {money(product.price * 0.9)}</span>
                </span>
                <span className="block text-xs text-dim">
                  Every 4, 6 or 8 weeks. Skip, pause or cancel any time from your account.
                </span>
              </span>
            </label>
          </div>
        </fieldset>
      ) : null}

      <div className="mt-8 flex flex-wrap items-stretch gap-3">
        <div className="flex items-center rounded-full border border-line bg-surface">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-12 w-12 items-center justify-center text-lg text-cloud transition-colors hover:text-violet-soft"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm tabular-nums text-cloud" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="flex h-12 w-12 items-center justify-center text-lg text-cloud transition-colors hover:text-violet-soft"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            addToCart(
              subscribe ? { ...product, price: Number((product.price * 0.9).toFixed(2)) } : product,
              qty,
              subscribe ? { ...selected, Delivery: "Subscription, every 4 weeks" } : selected,
            )
          }
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-8 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          Add to basket — {money(unitPrice * qty)}
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-pressed={wished}
          className={cx(
            "flex h-12 w-12 items-center justify-center rounded-full border transition-colors",
            wished ? "border-rose/50 bg-rose/15 text-rose" : "border-line text-cloud hover:border-rose/50 hover:text-rose",
          )}
          aria-label={wished ? "Remove from wishlist" : "Save for later"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </button>
      </div>

      <ul className="mt-7 grid gap-3 border-t border-line pt-7 text-sm text-muted sm:grid-cols-2">
        {[
          `Free UK delivery over ${money(site.freeShippingThreshold)}`,
          "Dispatched same day before 15:00",
          "Age-verified signature on delivery",
          "30-day returns on sealed items",
        ].map((t) => (
          <li key={t} className="flex items-start gap-2.5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-mint" aria-hidden="true">
              <path d="M4 12.5l5.5 5.5L20 7" />
            </svg>
            {t}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-dim">
        Contains nicotine unless stated otherwise. Nicotine is an addictive substance. Not for sale to
        anyone under {site.minimumAge}.{" "}
        <Link href="/age-verification" className="underline underline-offset-2 hover:text-muted">
          Read our age policy
        </Link>
        .
      </p>
    </div>
  );
}
