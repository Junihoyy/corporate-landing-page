"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Isi dengan URL video perusahaan:
 * - YouTube/Vimeo embed, mis. "https://www.youtube.com/embed/VIDEO_ID"
 * - atau file video langsung, mis. "/videos/company-profile.mp4"
 * Dibiarkan kosong, modal menampilkan pesan "coming soon".
 */
const VIDEO_SRC = "";

interface VideoStatItem {
  id: string;
  label: string;
  /** Teks statis, dipakai bila `count` tidak diisi. */
  value?: string;
  /** Angka yang dihitung naik dari 0. */
  count?: number;
  suffix?: string;
}

const VIDEO_STATS: VideoStatItem[] = [
  { id: "stat-1", label: "Service", count: 24, suffix: "/7" },
  { id: "stat-2", label: "Delivery", value: "Nationwide" },
  { id: "stat-3", label: "Steps to Handover", count: 3 },
  { id: "stat-4", label: "Warranty", value: "Official" },
];

const HEADING_WORDS: Array<{ text: string; accent?: boolean }> = [
  { text: "Discover", accent: true },
  { text: "How", accent: true },
  { text: "We", accent: true },
  { text: "Bring", accent: true },
  { text: "Quality" },
  { text: "to" },
  { text: "Every" },
  { text: "Kitchen" },
];

/** Menandai kapan sebuah elemen pertama kali masuk viewport. */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/** Menghitung naik dari 0 ke target saat `start` bernilai true. */
function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = reduce ? 1 : Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);

  return value;
}

const STYLES = `
.wv-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.wv-in .wv-reveal { opacity: 1; transform: none; }

.wv-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; }
.wv-word > span {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.wv-in .wv-word > span { transform: none; }

.wv-line {
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
}
.wv-in .wv-line { transform: scaleX(1); }

.wv-banner {
  clip-path: inset(100% 0 0 0);
  transition: clip-path 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.35s;
}
.wv-in .wv-banner { clip-path: inset(0 0 0 0); }

.wv-strip {
  opacity: 0;
  transform: translateX(70px);
  transition:
    opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.9s,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.9s;
}
.wv-in .wv-strip { opacity: 1; transform: none; }

@keyframes wv-ring {
  0% { transform: scale(1); opacity: 0.55; }
  80%, 100% { transform: scale(1.65); opacity: 0; }
}
@keyframes wv-modal-bg { from { opacity: 0; } to { opacity: 1; } }
@keyframes wv-modal-card {
  from { opacity: 0; transform: translateY(24px) scale(0.96); }
  to { opacity: 1; transform: none; }
}
.wv-ring { animation: wv-ring 2.4s cubic-bezier(0, 0, 0.2, 1) infinite; }
.wv-modal-bg { animation: wv-modal-bg 0.3s ease-out both; }
.wv-modal-card { animation: wv-modal-card 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }

@media (prefers-reduced-motion: reduce) {
  .wv-reveal, .wv-word > span, .wv-line, .wv-strip { opacity: 1; transform: none; transition: none; }
  .wv-banner { clip-path: none; transition: none; }
  .wv-ring, .wv-modal-bg, .wv-modal-card { animation: none; }
}
`;

function StatCell({
  stat,
  showDivider,
  start,
}: {
  stat: VideoStatItem;
  showDivider: boolean;
  start: boolean;
}) {
  const counted = useCountUp(stat.count ?? 0, start && stat.count !== undefined);
  const display =
    stat.count !== undefined ? `${counted}${stat.suffix ?? ""}` : stat.value;

  return (
    <div className="relative flex flex-col items-center justify-center px-4 py-3 text-center">
      <span className="font-inter text-[15px] leading-normal font-semibold text-white/90 sm:text-[17px]">
        {stat.label}
      </span>
      <span className="mt-1 font-inter text-[24px] leading-normal font-semibold tabular-nums sm:text-[28px]">
        {display}
      </span>

      {showDivider && (
        <Image
          src="/images/about/video-stat-divider.svg"
          alt=""
          width={1}
          height={59}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-0 hidden h-14.75 w-px -translate-y-1/2 sm:block"
        />
      )}
    </div>
  );
}

export default function WatchVideoSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const { ref, inView } = useInView<HTMLElement>();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!videoModalOpen) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [videoModalOpen]);

  const isVideoFile = /\.(mp4|webm)(\?.*)?$/i.test(VIDEO_SRC);

  return (
    <section
      ref={ref}
      aria-labelledby="watch-video-heading"
      className={`relative w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-0 ${
        inView ? "wv-in" : ""
      }`}
    >
      <style>{STYLES}</style>

      <div className="mx-auto w-full max-w-360 px-6 sm:px-12 lg:min-h-207.5 lg:px-0 lg:pt-4.5 lg:pb-0">
        {/* Centered Header */}
        <div className="mx-auto flex max-w-154.25 flex-col items-center gap-4 text-center lg:px-6">
          <div className="wv-reveal flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="wv-line block h-0.5 w-7 shrink-0 bg-[#f4a261]"
            />
            <span className="font-inter text-base leading-normal font-semibold text-[#537895] sm:text-[20px]">
              Watch The Video
            </span>
          </div>

          <h2
            id="watch-video-heading"
            className="font-poppins text-[32px] leading-[1.24] font-bold sm:text-[40px] lg:text-[48px] lg:leading-14.75"
          >
            {HEADING_WORDS.map((word, i) => (
              <span key={`${word.text}-${i}`}>
                <span
                  className={`wv-word ${
                    word.accent ? "text-[#f4a261]" : "text-[#537895]"
                  }`}
                >
                  <span style={{ ["--d" as string]: `${100 + i * 70}ms` }}>
                    {word.text}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h2>
        </div>

        {/* Video Showcase + Overlapping Stats Bar */}
        <div className="relative mt-10 lg:mt-11">
          <div className="wv-banner group relative mx-auto aspect-1190/589 w-full max-w-297.5 overflow-hidden rounded-[6px] shadow-[0_40px_70px_-40px_rgba(9,32,63,0.8)]">
            <Image
              src="/images/about/video-kitchen-banner.png"
              alt="Multikon Erindotama engineering team inside commercial kitchen facility"
              fill
              sizes="(max-width: 1280px) 100vw, 1190px"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[#09203f]/45 via-transparent to-transparent"
            />

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Play company quality overview video"
              className="absolute top-1/2 left-1/2 flex size-21 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white bg-white/10 backdrop-blur-[2px] transition-all duration-300 hover:scale-110 hover:bg-[#f4a261]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-29 lg:size-35.5"
            >
              <span
                aria-hidden="true"
                className="wv-ring absolute inset-0 rounded-full border border-white/70"
              />
              <span
                aria-hidden="true"
                className="wv-ring absolute inset-0 rounded-full border border-white/50"
                style={{ animationDelay: "-1.2s" }}
              />
              <Image
                src="/images/about/video-play-icon.svg"
                alt=""
                width={61}
                height={61}
                aria-hidden="true"
                className="relative size-9.5 sm:size-12.5 lg:size-15.25"
              />
            </button>
          </div>

          {/* Bottom-Right Orange Stats Strip */}
          <div className="wv-strip relative z-10 mx-auto mt-6 grid w-full max-w-297.5 grid-cols-2 bg-[#f4a261] py-4 text-white shadow-[0_24px_40px_-24px_rgba(244,162,97,0.9)] sm:grid-cols-4 lg:-mt-27.25 lg:mr-0 lg:ml-auto lg:h-32.5 lg:max-w-210 lg:py-0">
            {VIDEO_STATS.map((stat, index) => (
              <StatCell
                key={stat.id}
                stat={stat}
                showDivider={index < VIDEO_STATS.length - 1}
                start={inView}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="wv-modal-bg fixed inset-0 z-50 flex items-center justify-center bg-[#09203f]/80 p-4 backdrop-blur-xs"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="wv-modal-card w-full max-w-190 overflow-hidden rounded-[24px] bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="video-modal-title"
                className="font-poppins text-xl font-bold text-[#09203f] sm:text-2xl"
              >
                CV. Multikon Erindotama — Kitchen Quality Overview
              </h3>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video"
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f3f3f3] font-poppins text-lg font-semibold text-[#09203f] transition-all duration-300 hover:rotate-90 hover:bg-[#f4a261] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4a261]"
              >
                &times;
              </button>
            </div>

            <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-[16px] bg-[#09203f]">
              {VIDEO_SRC ? (
                isVideoFile ? (
                  <video
                    src={VIDEO_SRC}
                    controls
                    autoPlay
                    playsInline
                    className="size-full object-cover"
                  />
                ) : (
                  <iframe
                    src={VIDEO_SRC}
                    title="CV. Multikon Erindotama — Kitchen Quality Overview"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="size-full border-0"
                  />
                )
              ) : (
                <>
                  <Image
                    src="/images/about/video-kitchen-banner.png"
                    alt="Multikon Erindotama commercial kitchen"
                    fill
                    sizes="(max-width: 768px) 100vw, 700px"
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09203f]/55 p-6 text-center text-white">
                    <p className="font-poppins text-lg font-semibold sm:text-xl">
                      Our company video is coming soon
                    </p>
                    <p className="mt-2 max-w-110 font-poppins text-sm text-white/90">
                      In the meantime, see how we work: consultation, equipment
                      supply and installation, then inspection before handover.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
