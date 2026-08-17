"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/context/StoreProvider";
import { ProductArt } from "@/components/ui/ProductArt";
import { money } from "@/lib/format";
import { site } from "@/lib/site";

export function CartView() {
  const { cart, setQty, removeLine, subtotal, shipping, total, hydrated, notify } = useStore();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl border border-line bg-surface" />;
  }

  if (!cart.length) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-12 text-center">
        <h2 className="font-display text-2xl font-semibold text-cloud">Your basket is empty</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Nothing in here yet. If you are not sure where to start, the finder asks four questions and
          recommends a setup — it takes about a minute.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink"
          >
            Browse the shop
          </Link>
          <Link
            href="/finder"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-cloud"
          >
            Help me choose
          </Link>
        </div>
      </div>
    );
  }

  const discount = promoApplied ? subtotal * 0.1 : 0;
  const payable = Math.max(0, total - discount);
  const toFreeShipping = site.freeShippingThreshold - subtotal;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div>
        {toFreeShipping > 0 ? (
          <div className="mb-6 rounded-2xl border border-cyan/25 bg-cyan/[0.06] p-5">
            <p className="text-sm text-cloud">
              Spend {money(toFreeShipping)} more for free delivery.
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet to-cyan transition-all"
                style={{ width: `${Math.min(100, (subtotal / site.freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="mb-6 rounded-2xl border border-mint/25 bg-mint/[0.06] p-5 text-sm text-mint">
            Free UK delivery unlocked.
          </div>
        )}

        <ul className="divide-y divide-line rounded-3xl border border-line bg-surface">
          {cart.map((line) => (
            <li key={line.key} className="flex gap-5 p-5">
              <Link href={`/product/${line.slug}`} className="shrink-0">
                <ProductArt hue={line.hue} icon={line.icon} className="h-24 w-24 rounded-2xl sm:h-28 sm:w-28" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-dim">{line.brand}</p>
                    <h2 className="mt-1 font-display text-sm font-semibold text-cloud">
                      <Link href={`/product/${line.slug}`} className="hover:text-violet-soft">
                        {line.name}
                      </Link>
                    </h2>
                    {Object.entries(line.options).length ? (
                      <dl className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
                        {Object.entries(line.options).map(([k, v]) => (
                          <div key={k} className="flex gap-1">
                            <dt className="text-dim">{k}:</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </div>
                  <span className="shrink-0 font-display text-sm font-semibold text-cloud">
                    {money(line.price * line.qty)}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => setQty(line.key, line.qty - 1)}
                      className="flex h-9 w-9 items-center justify-center text-cloud hover:text-violet-soft"
                      aria-label={`Decrease quantity of ${line.name}`}
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm tabular-nums text-cloud">{line.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(line.key, Math.min(99, line.qty + 1))}
                      className="flex h-9 w-9 items-center justify-center text-cloud hover:text-violet-soft"
                      aria-label={`Increase quantity of ${line.name}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(line.key)}
                    className="text-xs text-dim underline underline-offset-4 hover:text-rose"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 text-sm text-muted hover:text-cloud"
        >
          ← Continue shopping
        </Link>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-semibold text-cloud">Order summary</h2>

          <div className="mt-5">
            <label htmlFor="promo" className="text-xs font-semibold uppercase tracking-[0.18em] text-dim">
              Promo code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="promo"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="e.g. SWITCH10"
                className="min-w-0 flex-1 rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm text-cloud placeholder:text-dim focus:border-violet/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (promo.trim().toUpperCase() === "SWITCH10") {
                    setPromoApplied(true);
                    notify("Promo code applied — 10% off");
                  } else {
                    notify("That code is not recognised");
                  }
                }}
                className="shrink-0 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-cloud hover:border-violet/60"
              >
                Apply
              </button>
            </div>
            {promoApplied ? <p className="mt-2 text-xs text-mint">SWITCH10 applied — 10% off.</p> : null}
          </div>

          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="text-cloud">{money(subtotal)}</dd>
            </div>
            {promoApplied ? (
              <div className="flex justify-between">
                <dt className="text-mint">Discount (SWITCH10)</dt>
                <dd className="text-mint">−{money(discount)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd className="text-cloud">{shipping === 0 ? "Free" : money(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-display text-lg font-semibold">
              <dt className="text-cloud">Total</dt>
              <dd className="text-cloud">{money(payable)}</dd>
            </div>
            <p className="text-xs text-dim">Includes VAT at 20%.</p>
          </dl>

          <Link
            href="/checkout"
            className="mt-6 flex items-center justify-center rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Go to checkout
          </Link>

          <p className="mt-4 text-xs leading-relaxed text-dim">
            An electronic age check runs at checkout. Every nicotine order needs an age-verified
            signature on delivery from someone {site.minimumAge} or over.
          </p>
        </div>

        <div className="mt-5 rounded-3xl border border-line bg-surface-2 p-6 text-sm text-muted">
          <h3 className="font-display text-sm font-semibold text-cloud">Need a hand?</h3>
          <p className="mt-2 leading-relaxed">
            Live chat and phone are open 09:00 – 18:00, Monday to Friday. If you are not sure a device
            suits you, ask before you buy — we would rather that than process a return.
          </p>
          <Link href="/contact" className="mt-3 inline-block font-semibold text-violet-soft hover:underline">
            Contact us
          </Link>
        </div>
      </aside>
    </div>
  );
}
