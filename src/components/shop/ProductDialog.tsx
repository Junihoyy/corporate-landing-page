"use client";

import { useEffect, useRef } from "react";
import { Check, MessageCircle, Plus, X } from "lucide-react";
import ProductImage from "./ProductImage";
import {
  CATEGORIES,
  SHOP_CONTACT,
  formatRupiah,
  type Product,
  type Variant,
} from "./shopData";

interface ProductDialogProps {
  product: Product | null;
  variant: Variant | null;
  inQuote: boolean;
  onVariantChange: (variantId: string) => void;
  onToggleQuote: () => void;
  onClose: () => void;
}

export default function ProductDialog({
  product,
  variant,
  inQuote,
  onVariantChange,
  onToggleQuote,
  onClose,
}: ProductDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Buka atau tutup dialog bawaan browser mengikuti produk yang dipilih.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  const categoryLabel = product
    ? CATEGORIES.find((c) => c.id === product.category)?.label
    : undefined;

  const askLink =
    product && variant
      ? `https://wa.me/${SHOP_CONTACT.whatsapp}?text=${encodeURIComponent(
          `Hello Multikon Erindotama, I would like to ask about ${product.name} (${product.variantLabel}: ${variant.label}).`,
        )}`
      : "#";

  return (
    <dialog
      ref={ref}
      aria-label={product ? `${product.name} details` : "Product details"}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto max-h-[90vh] w-[min(94vw,880px)] overflow-y-auto rounded-2xl bg-white p-0 backdrop:bg-[#09203f]/70"
    >
      {product && variant && (
        <div className="grid md:grid-cols-2">
          <div className="relative bg-[#f5f5f5]">
            <ProductImage
              kind={product.imageKind}
              alt={product.name}
              className="aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[420px]"
            />
          </div>

          <div className="p-6 sm:p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white text-[#09203f] shadow-md transition-colors hover:bg-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <p className="font-poppins text-sm font-semibold text-[#c25d17]">
              {categoryLabel}
            </p>
            <h2 className="mt-1 pr-8 font-poppins text-[26px] font-bold leading-tight text-[#09203f]">
              {product.name}
            </h2>
            <p className="mt-2 font-poppins text-[15px] leading-7 text-[#3f4f5d]">
              {product.summary}
            </p>

            <fieldset className="mt-5">
              <legend className="font-poppins text-sm font-semibold text-[#09203f]">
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
                      className={`rounded-full border px-4 py-2 font-poppins text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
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

            <p className="mt-5 font-poppins text-[28px] font-bold text-[#537895]">
              {formatRupiah(variant.price)}
            </p>
            <p className="mt-1 font-poppins text-[13px] leading-5 text-[#5f6b76]">
              Prices exclude delivery and installation. Final pricing is
              confirmed in your quotation.
            </p>

            <ul className="mt-5 space-y-2">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 font-poppins text-[15px] leading-6 text-[#3f4f5d]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#537895]/10 text-[#537895]"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <dl className="mt-5 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5] font-poppins text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#5f6b76]">{spec.label}</dt>
                  <dd className="text-right font-medium text-[#09203f]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onToggleQuote}
                aria-pressed={inQuote}
                className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border font-poppins text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
                  inQuote
                    ? "border-[#537895] bg-[#537895] text-white"
                    : "border-[#537895] bg-[#537895] text-white hover:bg-[#466883]"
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
              <a
                href={askLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#537895] font-poppins text-[15px] font-semibold text-[#537895] transition-colors hover:bg-[#537895] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Ask on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
