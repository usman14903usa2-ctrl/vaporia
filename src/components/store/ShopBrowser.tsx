"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/categories";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";
import { cx, money } from "@/lib/format";

type Sort = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  newest: "Newest first",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Highest rated",
};

export function ShopBrowser({
  products,
  initialSort = "featured",
  lockedCategory,
  lockedSubcategory,
}: {
  products: Product[];
  initialSort?: Sort;
  lockedCategory?: string;
  lockedSubcategory?: string;
}) {
  const [sort, setSort] = useState<Sort>(initialSort);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedSubs, setSelectedSubs] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const ceiling = useMemo(
    () => Math.ceil(Math.max(...products.map((p) => p.price)) / 5) * 5,
    [products],
  );
  const priceCap = maxPrice || ceiling;

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products],
  );

  const availableCats = useMemo(
    () => categories.filter((c) => products.some((p) => p.category === c.slug)),
    [products],
  );

  const availableSubs = useMemo(() => {
    if (lockedCategory) {
      const cat = categories.find((c) => c.slug === lockedCategory);
      return (cat?.subcategories ?? []).map((s) => ({ ...s, category: cat!.slug }));
    }
    return [];
  }, [lockedCategory]);

  const toggle = (list: string[], setList: (v: string[]) => void, value: string) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const filtered = useMemo(() => {
    const out = products.filter((p) => {
      if (selectedCats.length && !selectedCats.includes(p.category)) return false;
      if (selectedSubs.length && !selectedSubs.includes(p.subcategory)) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      if (p.price > priceCap) return false;
      if (minRating && p.rating < minRating) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (onSaleOnly && !p.compareAt) return false;
      return true;
    });

    switch (sort) {
      case "newest":
        return out.sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
      case "price-asc":
        return out.sort((a, b) => a.price - b.price);
      case "price-desc":
        return out.sort((a, b) => b.price - a.price);
      case "rating":
        return out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      default:
        return out.sort(
          (a, b) =>
            Number(b.badges.includes("Bestseller")) - Number(a.badges.includes("Bestseller")) ||
            b.reviewCount - a.reviewCount,
        );
    }
  }, [products, selectedCats, selectedSubs, selectedBrands, priceCap, minRating, inStockOnly, onSaleOnly, sort]);

  const activeCount =
    selectedCats.length +
    selectedSubs.length +
    selectedBrands.length +
    (maxPrice ? 1 : 0) +
    (minRating ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  const reset = () => {
    setSelectedCats([]);
    setSelectedSubs([]);
    setSelectedBrands([]);
    setMaxPrice(0);
    setMinRating(0);
    setInStockOnly(false);
    setOnSaleOnly(false);
  };

  const FilterBlock = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-b border-line py-6 first:pt-0 last:border-0">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-dim">{title}</h3>
      {children}
    </div>
  );

  const CheckRow = ({
    label,
    checked,
    onChange,
    count,
  }: {
    label: string;
    checked: boolean;
    onChange: () => void;
    count?: number;
  }) => (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-muted transition-colors hover:text-cloud">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 appearance-none rounded border border-line bg-surface-2 checked:border-violet checked:bg-violet"
      />
      <span className="flex-1">{label}</span>
      {count !== undefined ? <span className="text-xs text-dim">{count}</span> : null}
    </label>
  );

  const filters = (
    <div className="text-sm">
      {!lockedCategory ? (
        <FilterBlock title="Category">
          {availableCats.map((c) => (
            <CheckRow
              key={c.slug}
              label={c.name}
              checked={selectedCats.includes(c.slug)}
              onChange={() => toggle(selectedCats, setSelectedCats, c.slug)}
              count={products.filter((p) => p.category === c.slug).length}
            />
          ))}
        </FilterBlock>
      ) : null}

      {lockedCategory && !lockedSubcategory && availableSubs.length ? (
        <FilterBlock title="Shelf">
          {availableSubs.map((s) => (
            <CheckRow
              key={s.slug}
              label={s.name}
              checked={selectedSubs.includes(s.slug)}
              onChange={() => toggle(selectedSubs, setSelectedSubs, s.slug)}
              count={products.filter((p) => p.subcategory === s.slug).length}
            />
          ))}
        </FilterBlock>
      ) : null}

      <FilterBlock title="Brand">
        {brands.map((b) => (
          <CheckRow
            key={b}
            label={b}
            checked={selectedBrands.includes(b)}
            onChange={() => toggle(selectedBrands, setSelectedBrands, b)}
            count={products.filter((p) => p.brand === b).length}
          />
        ))}
      </FilterBlock>

      <FilterBlock title="Maximum price">
        <input
          type="range"
          min={1}
          max={ceiling}
          step={1}
          value={priceCap}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-violet"
          aria-label="Maximum price"
        />
        <div className="mt-2 flex justify-between text-xs text-dim">
          <span>{money(1)}</span>
          <span className="font-medium text-cloud">Up to {money(priceCap)}</span>
        </div>
      </FilterBlock>

      <FilterBlock title="Rating">
        <div className="flex flex-wrap gap-2">
          {[0, 4, 4.5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              className={cx(
                "rounded-full border px-3 py-1.5 text-xs transition-colors",
                minRating === r
                  ? "border-violet bg-violet/15 text-cloud"
                  : "border-line text-muted hover:text-cloud",
              )}
            >
              {r === 0 ? "Any" : `${r}★ and up`}
            </button>
          ))}
        </div>
      </FilterBlock>

      <FilterBlock title="Availability">
        <CheckRow label="In stock only" checked={inStockOnly} onChange={() => setInStockOnly((v) => !v)} />
        <CheckRow label="Reduced items only" checked={onSaleOnly} onChange={() => setOnSaleOnly((v) => !v)} />
      </FilterBlock>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-cloud">Filters</h2>
            {activeCount > 0 ? (
              <button type="button" onClick={reset} className="text-xs text-violet-soft hover:underline">
                Clear ({activeCount})
              </button>
            ) : null}
          </div>
          {filters}
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <p className="text-sm text-muted">
            <span className="font-medium text-cloud">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "product" : "products"}
            {activeCount > 0 ? " matching your filters" : ""}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="rounded-full border border-line px-4 py-2 text-sm text-cloud lg:hidden"
            >
              Filters{activeCount ? ` (${activeCount})` : ""}
            </button>
            <label className="flex items-center gap-2 text-sm text-muted">
              <span className="hidden sm:inline">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-cloud focus:border-violet focus:outline-none"
              >
                {(Object.keys(sortLabels) as Sort[]).map((s) => (
                  <option key={s} value={s} className="bg-surface">
                    {sortLabels[s]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-line bg-surface p-12 text-center">
            <p className="font-display text-lg font-semibold text-cloud">Nothing matches those filters.</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Try widening the price range or clearing a brand. If you were looking for something
              specific and cannot find it, tell us — we will often order it in.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="rounded-full bg-cloud px-5 py-2.5 text-sm font-semibold text-ink"
              >
                Clear filters
              </button>
              <Link
                href="/contact"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud"
              >
                Request a product
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {filtersOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[88%] max-w-sm overflow-y-auto border-r border-line bg-surface p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display font-semibold text-cloud">Filters</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-cloud"
                aria-label="Close filters"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            {filters}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={reset}
                className="flex-1 rounded-full border border-line py-3 text-sm font-semibold text-cloud"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="flex-1 rounded-full bg-gradient-to-r from-violet to-cyan py-3 text-sm font-semibold text-ink"
              >
                Show {filtered.length}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
