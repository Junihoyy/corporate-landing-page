"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductChard";
import ProductDialog from "./ProductDialog";
import QuoteDialog from "./QuoteDialog";
import {
  CATEGORIES,
  PRICE_RANGES,
  PRODUCTS,
  SORT_OPTIONS,
  quoteKey,
  type CategoryId,
  type Product,
  type QuoteLine,
  type SortId,
  type Variant,
} from "./shopData";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const INITIAL_COUNT = 6;
const STEP = 6;

type CategoryFilter = CategoryId | "all";

export default function ProductCatalog() {
  const reduce = useReducedMotion() ?? false;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [priceId, setPriceId] = useState("any");
  const [sort, setSort] = useState<SortId>("featured");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [chosenVariants, setChosenVariants] = useState<Record<string, string>>({});
  const [quote, setQuote] = useState<Record<string, number>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const priceRange = PRICE_RANGES.find((r) => r.id === priceId) ?? PRICE_RANGES[0];

  /* ---------- Penyaringan dan pengurutan ---------- */

  // Hasil setelah pencarian dan harga (dipakai juga untuk menghitung jumlah per kategori)
  const baseMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      const matchesPrice = p.variants.some(
        (v) => v.price >= priceRange.min && v.price < priceRange.max,
      );
      return matchesQuery && matchesPrice;
    });
  }, [query, priceRange]);

  const counts = useMemo(() => {
    const result: Record<CategoryFilter, number> = {
      all: baseMatches.length,
      sinks: 0,
      refrigeration: 0,
      cooking: 0,
    };
    baseMatches.forEach((p) => {
      result[p.category] += 1;
    });
    return result;
  }, [baseMatches]);

  const results = useMemo(() => {
    const list =
      category === "all"
        ? [...baseMatches]
        : baseMatches.filter((p) => p.category === category);
    const startPrice = (p: Product) =>
      Math.min(
        ...p.variants
          .filter((v) => v.price >= priceRange.min && v.price < priceRange.max)
          .map((v) => v.price),
      );
    if (sort === "price-asc") list.sort((a, b) => startPrice(a) - startPrice(b));
    if (sort === "price-desc") list.sort((a, b) => startPrice(b) - startPrice(a));
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [baseMatches, category, sort, priceRange]);

  const visible = results.slice(0, visibleCount);

  const getVariant = (product: Product): Variant => {
    const chosen = product.variants.find((v) => v.id === chosenVariants[product.id]);
    if (chosen) return chosen;
    return (
      product.variants.find(
        (v) => v.price >= priceRange.min && v.price < priceRange.max,
      ) ?? product.variants[0]
    );
  };

  /* ---------- Filter aktif ---------- */

  const resetPaging = () => setVisibleCount(INITIAL_COUNT);

  const activeFilters = [
    query.trim() !== "" && {
      key: "query",
      label: `Search: ${query.trim()}`,
      clear: () => setQuery(""),
    },
    category !== "all" && {
      key: "category",
      label: CATEGORIES.find((c) => c.id === category)?.label ?? "",
      clear: () => setCategory("all"),
    },
    priceId !== "any" && {
      key: "price",
      label: priceRange.label,
      clear: () => setPriceId("any"),
    },
  ].filter((f): f is { key: string; label: string; clear: () => void } => Boolean(f));

  const clearAll = () => {
    setQuery("");
    setCategory("all");
    setPriceId("any");
    resetPaging();
  };

  /* ---------- Daftar penawaran ---------- */

  const quoteLines: QuoteLine[] = Object.entries(quote).flatMap(([key, qty]) => {
    const [productId, variantId] = key.split(":");
    const product = PRODUCTS.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.id === variantId);
    return product && variant ? [{ key, product, variant, qty }] : [];
  });
  const quoteCount = quoteLines.reduce((n, l) => n + l.qty, 0);

  const toggleQuote = (product: Product, variant: Variant) => {
    const key = quoteKey(product.id, variant.id);
    setQuote((prev) => {
      const next = { ...prev };
      if (key in next) delete next[key];
      else next[key] = 1;
      return next;
    });
  };

  const changeQty = (key: string, delta: number) => {
    setQuote((prev) => {
      const qty = (prev[key] ?? 0) + delta;
      const next = { ...prev };
      if (qty <= 0) delete next[key];
      else next[key] = Math.min(qty, 99);
      return next;
    });
  };

  const removeLine = (key: string) =>
    setQuote((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedId) ?? null;
  const selectedVariant = selectedProduct ? getVariant(selectedProduct) : null;

  const radioClass =
    "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 font-poppins text-[15px] text-[#3f4f5d] hover:bg-[#f5f5f5] has-[:checked]:bg-[#537895]/10 has-[:checked]:font-semibold has-[:checked]:text-[#537895] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#537895]";

  return (
    <section
      aria-labelledby="catalog-heading"
      className="w-full bg-white py-12 sm:py-16 lg:py-[72px]"
    >
      <h2 id="catalog-heading" className="sr-only">
        Product catalog
      </h2>

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 lg:px-[70px]">
        {/* Filter */}
        <div>
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="shop-filters"
            onClick={() => setFiltersOpen((open) => !open)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#537895] px-5 font-poppins text-[15px] font-semibold text-[#537895] lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters
            {activeFilters.length > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-[#537895] text-xs text-white">
                {activeFilters.length}
              </span>
            )}
          </button>

          <aside
            id="shop-filters"
            aria-label="Product filters"
            className={`${filtersOpen ? "mt-4 block" : "hidden"} space-y-6 lg:sticky lg:top-24 lg:mt-0 lg:block`}
          >
            <div>
              <label
                htmlFor="shop-search"
                className="font-poppins text-sm font-semibold text-[#09203f]"
              >
                Search products
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#5f6b76]"
                  aria-hidden="true"
                />
                <input
                  id="shop-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    resetPaging();
                  }}
                  placeholder="Sink, chiller, charbroiler"
                  className="h-11 w-full rounded-xl border border-[#898989] bg-white pl-10 pr-3 font-poppins text-[15px] text-[#09203f] placeholder:text-[#6b7280] focus:border-[#537895] focus:outline-none focus:ring-2 focus:ring-[#537895]/30"
                />
              </div>
            </div>

            <fieldset>
              <legend className="font-poppins text-sm font-semibold text-[#09203f]">
                Category
              </legend>
              <div className="mt-2 flex flex-col">
                {([{ id: "all", label: "All products" }, ...CATEGORIES] as {
                  id: CategoryFilter;
                  label: string;
                }[]).map((c) => (
                  <label key={c.id} className={radioClass}>
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="category"
                        value={c.id}
                        checked={category === c.id}
                        onChange={() => {
                          setCategory(c.id);
                          resetPaging();
                        }}
                        className="size-4 accent-[#537895]"
                      />
                      {c.label}
                    </span>
                    <span className="text-sm text-[#5f6b76]">{counts[c.id]}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-poppins text-sm font-semibold text-[#09203f]">
                Price
              </legend>
              <div className="mt-2 flex flex-col">
                {PRICE_RANGES.map((r) => (
                  <label key={r.id} className={radioClass}>
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="price"
                        value={r.id}
                        checked={priceId === r.id}
                        onChange={() => {
                          setPriceId(r.id);
                          resetPaging();
                        }}
                        className="size-4 accent-[#537895]"
                      />
                      {r.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </aside>
        </div>

        {/* Hasil */}
        <div className="mt-8 min-w-0 lg:mt-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="font-poppins text-sm text-[#5f6b76]"
            >
              Showing {visible.length} of {results.length} products
            </p>
            <div className="flex items-center gap-3">
              <label
                htmlFor="shop-sort"
                className="font-poppins text-sm font-medium text-[#3f4f5d]"
              >
                Sort by
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortId);
                  resetPaging();
                }}
                className="h-11 rounded-xl border border-[#898989] bg-white px-3 font-poppins text-[15px] text-[#09203f] focus:border-[#537895] focus:outline-none focus:ring-2 focus:ring-[#537895]/30"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter yang sedang dipakai */}
          {activeFilters.length > 0 && (
            <ul
              aria-label="Applied filters"
              className="mt-4 flex flex-wrap items-center gap-2"
            >
              {activeFilters.map((f) => (
                <li key={f.key}>
                  <button
                    type="button"
                    onClick={() => {
                      f.clear();
                      resetPaging();
                    }}
                    aria-label={`Remove filter: ${f.label}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#537895]/10 py-1.5 pl-4 pr-3 font-poppins text-sm font-medium text-[#537895] hover:bg-[#537895]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                  >
                    {f.label}
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={clearAll}
                  className="font-poppins text-sm font-medium text-[#5f6b76] underline underline-offset-4 hover:text-[#09203f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                >
                  Clear all
                </button>
              </li>
            </ul>
          )}

          {results.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#d9d9d9] p-10 text-center">
              <p className="font-poppins text-lg font-semibold text-[#09203f]">
                No products match your filters
              </p>
              <p className="mt-1 font-poppins text-[15px] text-[#5f6b76]">
                Try a different search or clear the filters.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 inline-flex h-11 items-center rounded-full bg-[#537895] px-6 font-poppins text-[15px] font-semibold text-white hover:bg-[#466883] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((product) => {
                  const variant = getVariant(product);
                  return (
                    <motion.li
                      key={product.id}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                      <ProductCard
                        product={product}
                        variant={variant}
                        inQuote={quoteKey(product.id, variant.id) in quote}
                        onVariantChange={(variantId) =>
                          setChosenVariants((prev) => ({ ...prev, [product.id]: variantId }))
                        }
                        onToggleQuote={() => toggleQuote(product, variant)}
                        onView={() => setSelectedId(product.id)}
                      />
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}

          {results.length > visibleCount && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + STEP)}
                className="inline-flex h-12 items-center rounded-full border border-[#537895] px-8 font-montserrat text-base font-semibold text-[#537895] transition-colors duration-200 hover:bg-[#537895] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
              >
                Show more products
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bar daftar penawaran */}
      <AnimatePresence>
        {quoteCount > 0 && (
          <motion.div
            key="quote-bar"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
          >
            <div className="flex items-center gap-4 rounded-full bg-[#09203f] py-2 pl-6 pr-2 text-white shadow-xl">
              <p className="font-poppins text-sm font-medium">
                {quoteCount} {quoteCount === 1 ? "item" : "items"} in your quote list
              </p>
              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                aria-haspopup="dialog"
                className="rounded-full bg-[#f4a261] px-5 py-2.5 font-poppins text-sm font-semibold text-[#16283b] transition-colors hover:bg-[#f7b27a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Review quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ProductDialog
        product={selectedProduct}
        variant={selectedVariant}
        inQuote={
          selectedProduct && selectedVariant
            ? quoteKey(selectedProduct.id, selectedVariant.id) in quote
            : false
        }
        onVariantChange={(variantId) => {
          if (selectedProduct) {
            setChosenVariants((prev) => ({ ...prev, [selectedProduct.id]: variantId }));
          }
        }}
        onToggleQuote={() => {
          if (selectedProduct && selectedVariant) toggleQuote(selectedProduct, selectedVariant);
        }}
        onClose={() => setSelectedId(null)}
      />

      <QuoteDialog
        open={quoteOpen}
        lines={quoteLines}
        onChangeQty={changeQty}
        onRemove={removeLine}
        onClear={() => setQuote({})}
        onClose={closeQuote}
      />
    </section>
  );
}
