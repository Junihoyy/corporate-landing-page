"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Play, X } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

/**
 * Isi dengan video perusahaan:
 * - Embed YouTube atau Vimeo, mis. "https://www.youtube.com/embed/VIDEO_ID"
 * - atau file video, mis. "/videos/company-overview.mp4"
 * Dibiarkan kosong, tombol play tidak ditampilkan dan banner tampil sebagai foto.
 */
const VIDEO_SRC = "";
const VIDEO_TITLE = "Company overview video";

const isVideoFile = /\.(mp4|webm)(\?.*)?$/i.test(VIDEO_SRC);

export default function WatchVideoSection() {
  const reduce = useReducedMotion() ?? false;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      };

  function openDialog() {
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <section
      aria-labelledby="watch-video-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto flex max-w-[760px] flex-col items-center text-center"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            {VIDEO_SRC ? "Watch the Video" : "Our Work"}
          </motion.p>
          <motion.h2
            variants={item}
            id="watch-video-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Discover how we bring quality to every kitchen
          </motion.h2>
        </motion.div>

        <motion.div
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto mt-10 max-w-[1190px] lg:mt-12"
        >
          <div className="relative aspect-[1190/589] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/about/video-kitchen-banner.png"
              alt="Multikon Erindotama team inside a commercial kitchen"
              fill
              sizes="(max-width: 1280px) 100vw, 1190px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,32,63,0.45),transparent_60%)]"
            />

            {VIDEO_SRC && (
              <button
                type="button"
                onClick={openDialog}
                aria-haspopup="dialog"
                aria-label={`Play ${VIDEO_TITLE.toLowerCase()}`}
                className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#537895] shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:size-24"
              >
                <Play className="size-8 translate-x-0.5 fill-current sm:size-10" aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="mt-4 text-center font-poppins text-sm text-[#5f6b76]">
            See how our team plans, builds, and installs your kitchen.
          </p>
        </motion.div>
      </div>

      {VIDEO_SRC && (
        <dialog
          ref={dialogRef}
          aria-label={VIDEO_TITLE}
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDialog();
          }}
          className="m-auto w-[min(92vw,960px)] overflow-hidden rounded-2xl bg-black p-0 backdrop:bg-[#09203f]/80"
        >
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close video"
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {/* Media hanya dirender saat dialog terbuka agar video berhenti saat ditutup */}
          {open &&
            (isVideoFile ? (
              <video
                src={VIDEO_SRC}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full"
              />
            ) : (
              <iframe
                src={VIDEO_SRC}
                title={VIDEO_TITLE}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="aspect-video w-full border-0"
              />
            ))}
        </dialog>
      )}
    </section>
  );
}
