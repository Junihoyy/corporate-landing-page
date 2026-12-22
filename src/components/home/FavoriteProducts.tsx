"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, Heart, Star } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface ProductItem {
  id: string;
  name: string;
  /** Harga dalam rupiah. Data contoh, ganti dengan harga asli. */
  price: number;
  rating: number;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** Kotak dan posisi potongan dari gambar sprite. Dibiarkan sama seperti versi sebelumnya. */
  cropBoxClass: string;
  cropImgClass: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "double-bowl-sink-cabinet",
    name: "Double Bowl Sink Cabinet",
    price: 12000000,
    rating: 4.5,
    image: "/images/home/products-sink-cabinet-sheet.png",
    imageAlt: "Stainless steel double bowl sink cabinet with pull-down faucet",
    imageWidth: 500,
    imageHeight: 500,
    cropBoxClass:
      "mt-[20px] h-[273px] w-[270px] drop-shadow-[5px_8px_10px_rgba(0,0,0,0.07)]",
    cropImgClass: "h-[199.2%] left-[-8.47%] top-0 w-[201.61%]",
  },
  {
    id: "upright-chiller-cabinet",
    name: "Upright Chiller Cabinet",
    price: 18500000,
    rating: 4.5,
    image: "/images/home/products-sink-cabinet-sheet.png",
    imageAlt: "Stainless steel upright chiller cabinet",
    imageWidth: 500,
    imageHeight: 500,
    cropBoxClass:
      "mt-[57px] h-[237px] w-[286px] drop-shadow-[5px_8px_10px_rgba(0,0,0,0.07)]",
    cropImgClass: "h-[242.8%] left-[-104.95%] top-[-20.29%] w-[201.61%]",
  },
  {
    id: "gas-charbroiler-with-oven",
    name: "Gas Charbroiler with Oven",
    price: 24000000,
    rating: 4.5,
    image: "/images/home/products-grill-sheet.png",
    imageAlt: "Commercial stainless steel gas charbroiler grill with oven",
    imageWidth: 1280,
    imageHeight: 1280,
    cropBoxClass:
      "mt-[57px] h-[240px] w-[270px] drop-shadow-[3px_3px_4px_rgba(0,0,0,0.25)]",
    cropImgClass: "h-[368.88%] left-[-117.69%] top-[-261.96%] w-[328.21%]",
  },
  {
    id: "compact-sink-cabinet",
    name: "Compact Sink Cabinet",
    price: 9500000,
    rating: 4.5,
    image: "/images/home/products-sink-cabinet-sheet.png",
    imageAlt: "Stainless steel sink cabinet with pull-down faucet",
    imageWidth: 500,
    imageHeight: 500,
    cropBoxClass:
      "mt-[23px] h-[273px] w-[270px] drop-shadow-[5px_8px_10px_rgba(0,0,0,0.07)]",
    cropImgClass: "h-[199.2%] left-[-8.47%] top-0 w-[201.61%]",
  },
];

const formatRupiah = (value: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;

/** Bintang dengan dukungan setengah bintang, dibuat dari data rating. */
function Stars({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`Rated ${value} out of 5`} className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1) * 100;
        return (
          <span key={i} className="relative size-4">
            <Star
              aria-hidden="true"
              className="absolute inset-0 size-4 fill-slate-300 text-slate-300"
            />
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${fill}%` }}
            >
              <Star
                aria-hidden="true"
                className="size-4 max-w-none shrink-0 fill-[#f4a261] text-[#f4a261]"
              />
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function FavoriteProducts() {
  const reduce = useReducedMotion() ?? false;
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const line: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { y: "110%" },
        show: { y: 0, transition: { duration: 0.8, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="favorite-products-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[84px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Baris atas */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex max-w-[801px] flex-col gap-1">
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
            >
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
              Favorite Products
            </motion.p>

            <h2
              id="favorite-products-heading"
              className="font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#537895]">
                  Complete Your Professional Kitchen
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block">
                  <span className="text-[#537895]">with </span>
                  <span className="text-[#dd6f1f]">Our Products</span>
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.div variants={item} className="shrink-0 lg:mb-2">
            <ArrowLink href="/shop">View more</ArrowLink>
          </motion.div>
        </motion.div>

        {/* Kartu produk */}
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-x-[18px] gap-y-10 sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4"
        >
          {PRODUCTS.map((product) => {
            const isLiked = Boolean(liked[product.id]);
            return (
              <motion.li key={product.id} variants={item}>
                <article className="group flex h-full flex-col">
                  <div className="relative flex h-[317px] w-full items-start justify-center overflow-hidden bg-[#f5f5f5]">
                    <motion.button
                      type="button"
                      onClick={() =>
                        setLiked((prev) => ({ ...prev, [product.id]: !prev[product.id] }))
                      }
                      whileTap={reduce ? undefined : { scale: 0.85 }}
                      aria-pressed={isLiked}
                      aria-label={
                        isLiked
                          ? `Remove ${product.name} from favorites`
                          : `Add ${product.name} to favorites`
                      }
                      className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white/85 shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                    >
                      <motion.span
                        key={String(isLiked)}
                        initial={false}
                        animate={
                          isLiked && !reduce ? { scale: [1, 1.35, 1] } : { scale: 1 }
                        }
                        transition={{ duration: 0.35 }}
                        className="grid place-items-center"
                      >
                        <Heart
                          aria-hidden="true"
                          className={`size-[18px] ${
                            isLiked
                              ? "fill-[#d6334a] text-[#d6334a]"
                              : "text-[#537895]"
                          }`}
                        />
                      </motion.span>
                    </motion.button>

                    <div
                      className={`relative overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:transform-none ${product.cropBoxClass}`}
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        width={product.imageWidth}
                        height={product.imageHeight}
                        className={`pointer-events-none absolute max-w-none ${product.cropImgClass}`}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-1 pt-4">
                    <div className="flex items-center gap-2">
                      <Stars value={product.rating} />
                      <span className="font-poppins text-xs text-[#5f6b76]">
                        {product.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="font-poppins text-[18px] font-semibold leading-snug text-[#09203f]">
                      {product.name}
                    </h3>
                    <p className="font-poppins text-[20px] font-semibold text-[#537895]">
                      {formatRupiah(product.price)}
                    </p>
                    <Link
                      href="/#contact"
                      className="mt-1 inline-flex w-fit items-center gap-1.5 font-poppins text-sm font-semibold text-[#b45a1b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45a1b]"
                    >
                      Request a quote
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </Link>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
