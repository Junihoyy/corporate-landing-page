"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

/** Sudut miring pada foto tim (kiri bawah dan kanan atas). */
const CHAMFER =
  "polygon(0 0, calc(100% - 56px) 0, 100% 56px, 100% 100%, 56px 100%, 0 calc(100% - 56px))";

interface HighlightCard {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  variant: "primary" | "light";
  flipHorizontal?: boolean;
}

interface WhoWeAreProps {
  showViewMore?: boolean;
  highlightFirstCard?: boolean;
}

const CARDS: HighlightCard[] = [
  {
    title: "Kitchen Products",
    description:
      "Premium kitchen equipment for households and businesses, supplied and ready to install.",
    image: "/images/home/about-kitchen-products.png",
    imageAlt: "Stainless steel commercial kitchen equipment and exhaust hood",
    href: "/shop",
    variant: "primary",
  },
  {
    title: "Installation Services",
    description:
      "Our technicians handle installation, maintenance, and repairs from day one.",
    image: "/images/home/about-installation-services.png",
    imageAlt:
      "Technician wearing a safety helmet working on kitchen equipment installation",
    href: "/services",
    variant: "light",
    flipHorizontal: true,
  },
];

export default function WhoWeAre({
  showViewMore = true,
  highlightFirstCard = true,
}: WhoWeAreProps) {
  const reduce = useReducedMotion() ?? false;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const line: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { y: "110%" },
        show: { y: 0, transition: { duration: 0.8, ease: EASE } },
      };
  const wipe: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { clipPath: "inset(0 100% 0 0)" },
        show: {
          clipPath: "inset(0 0% 0 0)",
          transition: { duration: 1.1, ease: EASE },
        },
      };

  // Foto bergeser sedikit di dalam bingkainya saat halaman di-scroll.
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-6%", "6%"],
  );

  return (
    <section
      aria-labelledby="who-we-are-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Baris atas: judul dan tombol */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex w-full max-w-[640px] flex-col gap-4">
            <motion.p
              variants={item}
              className="flex items-center gap-[10px] font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
            >
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#f4a261]" />
              Who We Are
            </motion.p>

            <h2
              id="who-we-are-heading"
              className="font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#dd6f1f]">
                  Bringing you the
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#537895]">
                  kitchen equipment you need
                </motion.span>
              </span>
            </h2>

            <motion.p
              variants={item}
              className="font-poppins text-sm font-medium leading-[26px] text-[#5f6b76] sm:text-base sm:leading-7"
            >
              We supply quality kitchen equipment and back it with installation,
              service, and maintenance, so your kitchen keeps working the way it
              should.
            </motion.p>
          </div>

          {showViewMore && (
            <motion.div variants={item} className="shrink-0">
              <ArrowLink href="/about">View more</ArrowLink>
            </motion.div>
          )}
        </motion.div>

        {/* Foto tim dan dua kartu */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-[minmax(0,617px)_1fr] lg:items-end lg:gap-[51px]"
        >
          <motion.div
            ref={photoRef}
            variants={wipe}
            className="relative h-[300px] w-full sm:h-[360px] lg:h-[400px]"
          >
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: CHAMFER }}>
              <motion.div
                className="absolute inset-x-0 -inset-y-[8%]"
                style={{ y: imageY }}
              >
                <Image
                  src="/images/home/about-team.png"
                  alt="Multikon Erindotama technical team in safety gear"
                  fill
                  sizes="(max-width: 1024px) 100vw, 617px"
                  className="object-cover"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(22,40,59,0.75),transparent)]"
              />
              <p className="absolute bottom-5 left-6 right-16 font-poppins text-sm font-medium text-white sm:text-base">
                The Multikon Erindotama technical team, on site and ready to help.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-[31px]">
            {CARDS.map((card) => {
              const primary = highlightFirstCard && card.variant === "primary";
              return (
                <motion.div key={card.title} variants={item}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                  >
                    <div className="relative h-[220px] w-full overflow-hidden sm:h-[250px]">
                      <div
                        className={`absolute inset-0 ${card.flipHorizontal ? "-scale-x-100" : ""}`}
                      >
                        <Image
                          src={card.image}
                          alt={card.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, 300px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                        />
                      </div>
                    </div>

                    <div
                      className={`relative flex min-h-[132px] flex-1 flex-col justify-center gap-1 border px-[18px] py-4 pr-16 ${
                        primary
                          ? "border-[#537895] border-t-4 border-t-[#f4a261] bg-[#537895]"
                          : "border-[#9ca3af]/30 bg-white"
                      }`}
                    >
                      <h3
                        className={`font-poppins text-[20px] font-bold leading-snug ${
                          primary ? "text-white" : "text-[#537895]"
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`font-montserrat text-[15px] font-medium leading-6 ${
                          primary ? "text-white/90" : "text-[#5f6b76]"
                        }`}
                      >
                        {card.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-4 right-4 grid size-9 place-items-center rounded-full transition-colors duration-300 group-hover:bg-[#f4a261] group-hover:text-[#16283b] ${
                          primary
                            ? "bg-white/15 text-white"
                            : "bg-[#dee4ed] text-[#537895]"
                        }`}
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
