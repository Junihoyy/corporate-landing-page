"use client";

import { useEffect, useRef } from "react";
import { Mail, MessageCircle, Minus, Plus, Trash2, X } from "lucide-react";
import ProductImage from "./ProductImage";
import {
  SHOP_CONTACT,
  buildQuoteText,
  formatRupiah,
  type QuoteLine,
} from "./shopData";

interface QuoteDialogProps {
  open: boolean;
  lines: QuoteLine[];
  onChangeQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export default function QuoteDialog({
  open,
  lines,
  onChangeQty,
  onRemove,
  onClear,
  onClose,
}: QuoteDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Tutup otomatis saat daftar menjadi kosong
  useEffect(() => {
    if (open && lines.length === 0) onClose();
  }, [open, lines.length, onClose]);

  const subtotal = lines.reduce((sum, l) => sum + l.variant.price * l.qty, 0);
  const text = buildQuoteText(lines);
  const whatsappHref = `https://wa.me/${SHOP_CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailHref = `mailto:${SHOP_CONTACT.email}?subject=${encodeURIComponent(
    "Quote request",
  )}&body=${encodeURIComponent(text)}`;

  return (
    <dialog
      ref={ref}
      aria-labelledby="quote-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto max-h-[90vh] w-[min(94vw,640px)] overflow-y-auto rounded-2xl bg-white p-0 backdrop:bg-[#09203f]/70"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="quote-dialog-title"
              className="font-poppins text-[24px] font-bold text-[#09203f]"
            >
              Your quote list
            </h2>
            <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
              Send this list to our team and we will confirm availability,
              delivery, and final pricing.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote list"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f5f5f5] text-[#09203f] transition-colors hover:bg-[#e5e5e5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-6 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
          {lines.map((line) => (
            <li key={line.key} className="flex items-center gap-4 py-4">
              <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-[#f5f5f5]">
                <ProductImage kind={line.product.imageKind} className="h-full w-full" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-poppins text-[15px] font-semibold leading-snug text-[#09203f]">
                  {line.product.name}
                </p>
                <p className="font-poppins text-sm text-[#5f6b76]">
                  {line.product.variantLabel}: {line.variant.label}
                </p>
                <p className="mt-1 font-poppins text-sm font-semibold text-[#537895]">
                  {formatRupiah(line.variant.price * line.qty)}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onChangeQty(line.key, -1)}
                  aria-label={`Decrease quantity of ${line.product.name}`}
                  className="grid size-9 place-items-center rounded-full border border-[#d9d9d9] text-[#09203f] hover:border-[#537895] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                >
                  <Minus className="size-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="w-8 text-center font-poppins text-[15px] font-semibold text-[#09203f]"
                >
                  {line.qty}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeQty(line.key, 1)}
                  aria-label={`Increase quantity of ${line.product.name}`}
                  className="grid size-9 place-items-center rounded-full border border-[#d9d9d9] text-[#09203f] hover:border-[#537895] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                >
                  <Plus className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(line.key)}
                  aria-label={`Remove ${line.product.name}`}
                  className="ml-1 grid size-9 place-items-center rounded-full text-[#5f6b76] hover:bg-[#f5f5f5] hover:text-[#b91c1c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-baseline justify-between">
          <p className="font-poppins text-sm text-[#5f6b76]">Estimated subtotal</p>
          <p className="font-poppins text-[22px] font-bold text-[#09203f]">
            {formatRupiah(subtotal)}
          </p>
        </div>
        <p className="mt-1 font-poppins text-[13px] leading-5 text-[#5f6b76]">
          Prices exclude delivery and installation. Final pricing is confirmed
          in your quotation.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#537895] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#466883] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Send via WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={mailHref}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#537895] font-poppins text-[15px] font-semibold text-[#537895] transition-colors hover:bg-[#537895] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
          >
            <Mail className="size-4" aria-hidden="true" />
            Send by email
          </a>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="mt-4 font-poppins text-sm font-medium text-[#5f6b76] underline underline-offset-4 hover:text-[#09203f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
        >
          Clear list
        </button>
      </div>
    </dialog>
  );
}
