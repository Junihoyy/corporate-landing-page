"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  Award,
  Cog,
  HardHat,
  Play,
  SlidersHorizontal,
  X,
  type LucideIcon,
} from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

/**
 * Letakkan file video di public/videos/workshop-overview.mp4.
 * Ubah menjadi null jika video belum ada, maka tombol play disembunyikan.
 */
const VIDEO_SRC = "/videos/workshop-overview.mp4" as string | null;
const VIDEO_POSTER = "/images/home/why-choose-workshop.png";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

const FEATURES: Feature[] = [
  {
    title: "Customized Solutions",
    description:
      "Every business works differently. We design a solution around your menu, your space, and your budget.",
    icon: SlidersHorizontal,
  },
  {
    title: "Professional Team",
    description:
      "Our designers and technicians plan your kitchen layout around how your team actually works.",
    icon: HardHat,
  },
  {
    title: "Built to Last",
    description:
      "Premium, food-grade stainless steel that stands up to daily commercial use.",
    icon: Award,
  },
  {
    title: "Full Services",
    description:
      "One team from procurement and installation to service and maintenance.",
    icon: Cog,
  },
];

interface WhyChooseUsProps {
  showViewMore?: boolean;
}

export default function WhyChooseUs({
  showViewMore = true,
}: WhyChooseUsProps) {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
        hidden: { clipPath: "inset(0 0 100% 0)" },
        show: {
          clipPath: "inset(0 0 0% 0)",
          transition: { duration: 1, ease: EASE },
        },
      };

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 32 };

  function openVideo() {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {});
  }

  function closeVideo() {
    dialogRef.current?.close();
  }

  return (
    <section
      aria-labelledby="why-choose-us-heading"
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
          <div className="flex max-w-[644px] flex-col gap-1">
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
            >
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
              Why Choose Us
            </motion.p>

            <h2
              id="why-choose-us-heading"
              className="font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#537895]">
                  Trusted Choice
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#dd6f1f]">
                  for Your Business
                </motion.span>
              </span>
            </h2>
          </div>

          {showViewMore && (
            <motion.div variants={item} className="shrink-0 lg:mb-2">
              <ArrowLink href="/about">View more</ArrowLink>
            </motion.div>
          )}
        </motion.div>

        {/* Dua kolom */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-8 grid grid-cols-1 gap-8 lg:mt-6 lg:grid-cols-[1.02fr_1fr] lg:gap-[41px]"
        >
          {/* Foto workshop dan video */}
          <motion.div
            variants={wipe}
            className="group relative h-[320px] w-full overflow-hidden rounded-[24px] sm:h-[440px] lg:h-[568px]"
          >
            <Image
              src="/images/home/why-choose-workshop.png"
              alt="Technicians assembling stainless steel commercial kitchen equipment in the workshop"
              fill
              sizes="(max-width: 1024px) 100vw, 635px"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(22,40,59,0.75),transparent)]"
            />
            <p className="absolute bottom-6 left-6 right-6 font-poppins text-sm font-medium text-white sm:text-base">
              Every unit is built and checked in our own workshop.
            </p>

            {VIDEO_SRC && (
              <button
                type="button"
                onClick={openVideo}
                aria-haspopup="dialog"
                aria-label="Play workshop overview video"
                className="absolute left-1/2 top-1/2 grid size-[84px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/15 text-white backdrop-blur-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-[100px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-white/60 motion-safe:animate-ping"
                />
                <Play className="size-8 translate-x-0.5 fill-current sm:size-10" aria-hidden="true" />
              </button>
            )}
          </motion.div>

          {/* Daftar keunggulan */}
          <ul className="relative flex flex-col rounded-[24px] bg-[#537895] p-3 sm:p-5 lg:h-[568px]">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = active === index;
              return (
                <motion.li
                  key={feature.title}
                  variants={item}
                  onPointerEnter={() => setActive(index)}
                  className="relative flex-1"
                >
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="why-highlight"
                        aria-hidden="true"
                        transition={spring}
                        className="absolute inset-0 rounded-2xl bg-white/10"
                      />
                      <motion.span
                        layoutId="why-bar"
                        aria-hidden="true"
                        transition={spring}
                        className="absolute bottom-4 left-0 top-4 w-1.5 rounded-r-full bg-[#f4a261]"
                      />
                    </>
                  )}
                  <div className="relative flex h-full items-center gap-5 px-5 py-5 sm:gap-7 sm:px-8">
                    <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/15 text-white sm:size-16">
                      <Icon className="size-7 sm:size-8" aria-hidden="true" />
                    </div>
                    <div className="text-white">
                      <h3 className="font-poppins text-xl font-bold sm:text-[24px]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 max-w-[411px] font-poppins text-sm leading-6 text-white/90 sm:text-[15px]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </div>

      {/* Dialog video bawaan browser: Escape dan fokus sudah ditangani otomatis */}
      {VIDEO_SRC && (
        <dialog
          ref={dialogRef}
          aria-label="Workshop overview video"
          onClose={() => videoRef.current?.pause()}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVideo();
          }}
          className="m-auto w-[min(92vw,960px)] overflow-hidden rounded-2xl bg-black p-0 backdrop:bg-[#16283b]/80"
        >
          <button
            type="button"
            onClick={closeVideo}
            aria-label="Close video"
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {videoFailed ? (
            <p className="grid aspect-video place-items-center px-6 text-center font-poppins text-sm text-white">
              The video could not be loaded. Please try again later.
            </p>
          ) : (
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              poster={VIDEO_POSTER}
              controls
              playsInline
              preload="none"
              onError={() => setVideoFailed(true)}
              className="aspect-video w-full"
            />
          )}
        </dialog>
      )}
    </section>
  );
}
