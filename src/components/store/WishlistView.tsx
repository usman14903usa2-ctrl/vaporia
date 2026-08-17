"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";

export function WishlistView() {
  const { wishlist, hydrated } = useStore();

  if (!hydrated) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-96 animate-pulse rounded-3xl border border-line bg-surface" />
        ))}
      </div>
    );
  }

  const saved = products.filter((p) => wishlist.includes(p.slug));

  if (!saved.length) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-12 text-center">
        <h2 className="font-display text-xl font-semibold text-cloud">Nothing saved yet</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Tap the heart on any product to keep it here. Useful for comparing three liquids before you
          commit, or watching something that is nearly out of stock.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-ink"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-muted">
        {saved.length} saved {saved.length === 1 ? "item" : "items"}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {saved.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
