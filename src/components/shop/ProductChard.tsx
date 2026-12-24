"use client";

import { Check, Plus } from "lucide-react";
import ProductImage from "./ProductImage";
import { CATEGORIES, formatRupiah, type Product, type Variant } from "./shopData";

interface ProductCardProps {
  product: Product;
  variant: Variant;
  inQuote: boolean;
  onVariantChange: (variantId: string) => void;
  onToggleQuote: () => void;
  onView: () => void;
}

export default function ProductCard({
  product,
  variant,
  inQuote,
  onVariantChange,
  onToggleQuote,
  onView,
}: ProductCardProps) {
  const categoryLabel = CATEGORIES.find((c) => c.id === product.category)?.label;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9d9d9] bg-white transition-shadow duration-300 focus-within:border-[#537895] hover:shadow-[0_12px_30px_rgba(9,32,63,0.08)]">
      <div className="aspect-[4/3] bg-[#f5f5f5]">
        <ProductImage kind={product.imageKind} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-poppins text-xs font-semibold text-[#c25d17]">
          {categoryLabel}
        </p>

        <h3 className="mt-1 font-poppins text-[18px] font-semibold leading-snug text-[#09203f]">
          {/* Tombol ini diperluas ke seluruh kartu agar gambar dan judul membuka detail */}
          <button
            type="button"
            onClick={onView}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
          {product.summary}
        </p>

        <fieldset className="relative z-10 mt-4">
          <legend className="font-poppins text-xs font-semibold text-[#3f4f5d]">
            {product.variantLabel}
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.variants.map((v) => {
              const selected = v.id === variant.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onVariantChange(v.id)}
                  className={`rounded-full border px-3 py-1.5 font-poppins text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
                    selected
                      ? "border-[#537895] bg-[#537895] text-white"
                      : "border-[#d9d9d9] bg-white text-[#3f4f5d] hover:border-[#537895]"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-auto pt-5">
          <p className="font-poppins text-[22px] font-semibold text-[#537895]">
            {formatRupiah(variant.price)}
          </p>
          <button
            type="button"
            onClick={onToggleQuote}
            aria-pressed={inQuote}
            className={`relative z-10 mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border font-poppins text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
              inQuote
                ? "border-[#537895] bg-[#537895] text-white"
                : "border-[#537895] bg-white text-[#537895] hover:bg-[#537895] hover:text-white"
            }`}
          >
            {inQuote ? (
              <>
                <Check className="size-4" aria-hidden="true" />
                Added to quote
              </>
            ) : (
              <>
                <Plus className="size-4" aria-hidden="true" />
                Add to quote
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
