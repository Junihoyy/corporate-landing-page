"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Clock, Ruler, ShieldCheck } from "lucide-react";

/** Rasio foto hero (lebar / tinggi). Sesuaikan jika ukuran file Anda berbeda. */
const IMAGE_RATIO = 1440 / 775;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HEADLINE = ["Kitchens built to", "work as hard as", "your business."];

type Placement = "top" | "bottom" | "left";

type Hotspot = {
  id: string;
  /** Posisi titik dalam persen terhadap foto (0 sampai 100). */
  x: number;
  y: number;
  placement: Placement;
  title: string;
  detail: string;
};

const HOTSPOTS: Hotspot[] = [
  {
    id: "refrigeration",
    x: 45,
    y: 44,
    placement: "top",
    title: "Stainless steel refrigeration",
    detail: "Side-by-side units, specified to the daily volume of your kitchen.",
  },
  {
    id: "ovens",
    x: 65,
    y: 44,
    placement: "bottom",
    title: "Built-in double ovens",
    detail: "Flush-fitted and installed by our own technicians.",
  },
  {
    id: "hoods",
    x: 81,
    y: 20,
    placement: "bottom",
    title: "Extractor hoods",
    detail: "Wall-mounted hoods sized to your cooking line and ventilation.",
  },
  {
    id: "ranges",
    x: 81,
    y: 54,
    placement: "left",
    title: "Gas ranges and cooktops",
    detail: "Professional ranges supplied, connected, and tested on site.",
  },
  {
    id: "furniture",
    x: 74,
    y: 77,
    placement: "top",
    title: "Custom dining furniture",
    detail: "Tables and seating made to measure for your floor plan.",
  },
];

const FACTS = [
  { icon: Clock, label: "24/7 service support" },
  { icon: ShieldCheck, label: "Food-grade stainless steel" },
  { icon: Ruler, label: "Custom-built to your space" },
];

const TOOLTIP: Record<
  Placement,
  { className: string; offset: { x?: string; y?: string } }
> = {
  top: { className: "bottom-full left-1/2 pb-3", offset: { x: "-50%" } },
  bottom: { className: "top-full left-1/2 pt-3", offset: { x: "-50%" } },
  left: { className: "right-full top-1/2 pr-3", offset: { y: "-50%" } },
};

const fadeUp = (delay: number, reduce: boolean) => ({
  initial: reduce ? (false as const) : { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

/**
 * Meniru perilaku object-cover dengan rasio foto yang diketahui, sehingga
 * titik hotspot (dalam persen) selalu menempel pada objek yang sama di semua ukuran layar.
 */
function Stage({
  children,
  className = "",
  x,
  y,
  reduce,
}: {
  children: React.ReactNode;
  className?: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
  reduce: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center overflow-hidden ${className}`}
      style={{ containerType: "size" }}
    >
      <motion.div
        className="relative shrink-0"
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
        style={{
          width: `max(100cqw, calc(100cqh * ${IMAGE_RATIO}))`,
          aspectRatio: IMAGE_RATIO,
          ...(reduce ? {} : { x, y }),
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function HotspotMarker({
  spot,
  index,
  active,
  reduce,
  onOpen,
  onClose,
}: {
  spot: Hotspot;
  index: number;
  active: boolean;
  reduce: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const tooltip = TOOLTIP[spot.placement];

  return (
    <div
      data-hotspot
      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 ${
        active ? "z-30" : "z-10"
      }`}
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onOpen();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onClose();
      }}
      onFocus={onOpen}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onClose();
      }}
    >
      <motion.div
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 16,
          delay: 1.5 + index * 0.12,
        }}
      >
        <button
          type="button"
          onClick={onOpen}
          aria-expanded={active}
          aria-label={`${spot.title}: show details`}
          className="group relative grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span
            aria-hidden="true"
            className="absolute size-7 rounded-full bg-[#f4a261]/50 motion-safe:animate-ping"
          />
          <span
            aria-hidden="true"
            className="relative size-4 rounded-full border-2 border-white bg-[#f4a261] shadow-lg transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125"
          />
        </button>

        <AnimatePresence>
          {active && (
            <motion.div
              key="tooltip"
              role="group"
              aria-label={spot.title}
              className={`absolute w-64 ${tooltip.className}`}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={tooltip.offset}
            >
              <div className="rounded-2xl bg-white p-4 text-left shadow-2xl ring-1 ring-black/5">
                <p className="font-poppins text-sm font-semibold text-[#233d58]">
                  {spot.title}
                </p>
                <p className="mt-1 font-poppins text-[13px] leading-5 text-[#233d58]/75">
                  {spot.detail}
                </p>
                <Link
                  href="/shop"
                  className="mt-3 inline-flex items-center gap-1 font-poppins text-[13px] font-semibold text-[#b45a1b] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45a1b]"
                >
                  Browse products
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/**
 * Hero section for the Home page: full-bleed kitchen scene with a staged load
 * sequence, pointer parallax, and interactive product hotspots.
 */
export default function Hero() {
  const reduce = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState<string | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), {
    stiffness: 60,
    damping: 20,
  });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 60,
    damping: 20,
  });

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  // Tutup tooltip dengan Escape atau saat mengetuk di luar hotspot (layar sentuh).
  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("[data-hotspot]")) setActiveId(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [activeId]);

  return (
    <section
      aria-labelledby="home-hero-heading"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[680px] w-full items-center overflow-hidden bg-[#233d58] lg:h-[calc(100svh-104px)] lg:max-h-[860px] lg:min-h-[700px]"
    >
      {/* Layer 1: foto */}
      <Stage x={x} y={y} reduce={reduce} className="z-0">
        <Image
          src="/images/home/hero-kitchen-furniture.png"
          alt="Modern stainless steel commercial kitchen appliances and blue upholstered dining furniture"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Stage>

      {/* Layer 2: scrim agar teks putih tetap terbaca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#16283b]/35 bg-[linear-gradient(90deg,rgba(22,40,59,0.94)_0%,rgba(22,40,59,0.72)_34%,rgba(22,40,59,0.18)_62%,rgba(22,40,59,0)_80%)] lg:bg-transparent"
      />

      {/* Layer 3: hotspot (di atas scrim, mengikuti parallax foto) */}
      <Stage x={x} y={y} reduce={reduce} className="pointer-events-none z-[2]">
        {HOTSPOTS.map((spot, i) => (
          <HotspotMarker
            key={spot.id}
            spot={spot}
            index={i}
            reduce={reduce}
            active={activeId === spot.id}
            onOpen={() => setActiveId(spot.id)}
            onClose={() => setActiveId((cur) => (cur === spot.id ? null : cur))}
          />
        ))}
      </Stage>

      {/* Layer 4: konten */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-12 lg:px-[88px] lg:py-0">
        <div className="pointer-events-auto flex max-w-[600px] flex-col items-start">
          <h1
            id="home-hero-heading"
            className="font-poppins text-[clamp(2.25rem,4.6vw,4.25rem)] font-bold leading-[1.08] tracking-tight text-white"
          >
            {HEADLINE.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span
                  className={`block ${i === HEADLINE.length - 1 ? "text-[#f4a261]" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.35 + i * 0.12, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...fadeUp(0.75, reduce)}
            className="mt-6 max-w-[460px] font-poppins text-base leading-7 text-white/85"
          >
            Multikon Erindotama supplies, installs, and services commercial kitchen
            equipment and custom furniture for restaurants and growing businesses.
          </motion.p>

          <motion.div
            {...fadeUp(0.9, reduce)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/shop"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#f4a261] pl-6 pr-1.5 font-poppins text-[15px] font-semibold text-[#16283b] transition-colors duration-200 hover:bg-[#f7b27a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore products
              <span className="grid size-9 place-items-center rounded-full bg-[#16283b] text-white transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 font-poppins text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Talk to our team
            </Link>
          </motion.div>

          <motion.ul
            {...fadeUp(1.05, reduce)}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 pt-6 font-poppins text-sm text-white/90"
          >
            {FACTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-[#f4a261]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-6 right-6 z-10 hidden rounded-full bg-black/30 px-4 py-2 font-poppins text-xs text-white backdrop-blur md:block">
        Hover or tap the dots to explore this kitchen
      </p>
    </section>
  );
}
