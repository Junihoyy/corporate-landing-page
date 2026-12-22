"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface StoryMilestone {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  side: "left" | "right";
  active?: boolean;
}

const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: "milestone-1",
    number: "01",
    label: "Equipment",
    title: "Kitchen Equipment, Built for Work",
    description:
      "We provide commercial and residential kitchen equipment, from stainless steel tables and cabinet sinks to exhaust hoods and chillers.",
    image: "/images/about/story-milestone-1.png",
    imageAlt: "Technician holding stainless steel kitchen fittings in workshop",
    side: "left",
    active: true,
  },
  {
    id: "milestone-2",
    number: "02",
    label: "Custom",
    title: "Custom Furniture, Made to Fit",
    description:
      "Beyond standard equipment, we provide custom furniture and residential custom kitchens shaped around your space and your workflow.",
    image: "/images/about/story-milestone-2.png",
    imageAlt: "Technician inspecting stainless steel kitchen equipment components",
    side: "right",
  },
  {
    id: "milestone-3",
    number: "03",
    label: "Coverage",
    title: "From Greater Jakarta to All of Indonesia",
    description:
      "We deliver and handle installation projects across Greater Jakarta and throughout Indonesia, for hotels, cafes, hospitals, and homes alike.",
    image: "/images/about/story-milestone-1.png",
    imageAlt: "Multikon Erindotama specialist assembling commercial hardware",
    side: "left",
  },
  {
    id: "milestone-4",
    number: "04",
    label: "Assurance",
    title: "Backed by an Official Warranty",
    description:
      "All Multikon products and installation services include an official workmanship and product warranty.",
    image: "/images/about/story-milestone-2.png",
    imageAlt: "Engineering quality control on stainless steel kitchen parts",
    side: "right",
  },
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

const STYLES = `
.os-reveal {
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.os-head-in .os-reveal { opacity: 1; transform: none; }

.os-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; }
.os-word > span {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.os-head-in .os-word > span { transform: none; }

.os-text {
  opacity: 0;
  transform: translateX(var(--dx, 0px));
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.15s,
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.15s;
}
.os-in .os-text { opacity: 1; transform: none; }

.os-img { transition: clip-path 1.1s cubic-bezier(0.22, 1, 0.36, 1); }
.os-img-l { clip-path: inset(0 100% 0 0); }
.os-img-r { clip-path: inset(0 0 0 100%); }
.os-in .os-img { clip-path: inset(0 0 0 0); }
.os-img img { transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1); }
.os-img:hover img { transform: scale(1.06); }

.os-node {
  transform: scale(0);
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s;
}
.os-in .os-node { transform: scale(1); }

@keyframes os-ring {
  0% { transform: scale(1); opacity: 0.6; }
  80%, 100% { transform: scale(1.9); opacity: 0; }
}
.os-ring { animation: os-ring 2.2s cubic-bezier(0, 0, 0.2, 1) infinite; }

@media (prefers-reduced-motion: reduce) {
  .os-reveal, .os-text, .os-node { opacity: 1; transform: none; transition: none; }
  .os-word > span { transform: none; transition: none; }
  .os-img-l, .os-img-r { clip-path: none; transition: none; }
  .os-ring { animation: none; }
}
`;

function MilestoneItem({ milestone }: { milestone: StoryMilestone }) {
  const { ref, inView } = useInView<HTMLElement>(0.3);
  const isLeftImage = milestone.side === "left";

  const textBlock = (alignRight: boolean, filled: boolean) => (
    <div
      className={`os-text flex w-full max-w-102 flex-col items-start gap-2.5 ${
        alignRight ? "lg:items-end lg:text-right" : ""
      }`}
      style={{ ["--dx" as string]: alignRight ? "-36px" : "36px" }}
    >
      <span
        className={`inline-flex items-center justify-center gap-2 rounded-[20px] px-3.25 py-0.75 font-poppins text-[18px] leading-normal font-semibold sm:text-[22px] ${
          filled ? "bg-[#537895] text-white" : "text-[#537895]"
        }`}
      >
        <span className={filled ? "text-[#f4a261]" : "text-[#f4a261]"}>
          {milestone.number}
        </span>
        <span>{milestone.label}</span>
      </span>
      <h3 className="font-poppins text-[24px] leading-normal font-semibold text-[#09203f] sm:text-[28px]">
        {milestone.title}
      </h3>
      <p className="font-poppins text-[16px] leading-normal font-light text-[#09203f] sm:text-[18px]">
        {milestone.description}
      </p>
    </div>
  );

  return (
    <article
      ref={ref}
      className={`relative grid grid-cols-1 items-center gap-6 pl-12 lg:grid-cols-[1fr_76px_1fr] lg:gap-9 lg:pl-0 ${
        inView ? "os-in" : ""
      }`}
    >
      {/* Mobile / Tablet Timeline Dot */}
      <span
        aria-hidden="true"
        className="absolute top-6 left-4.5 -translate-x-1/2 lg:hidden"
      >
        <span
          className={`os-node block rounded-full ${
            milestone.active
              ? "size-6.5 border-6 border-[#f4a261] bg-white"
              : "size-4.5 bg-[#537895]"
          }`}
        />
      </span>

      {/* Left Column (Desktop) */}
      <div
        className={`flex ${
          isLeftImage
            ? "lg:justify-end"
            : "order-2 lg:order-1 lg:justify-end"
        }`}
      >
        {isLeftImage ? (
          <div className="os-img os-img-l relative h-55 w-full max-w-88.75 overflow-hidden rounded-[18px] shadow-[0_24px_44px_-26px_rgba(9,32,63,0.7)] sm:h-67.5">
            <Image
              src={milestone.image}
              alt={milestone.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, 355px"
              className="object-cover"
            />
          </div>
        ) : (
          textBlock(true, false)
        )}
      </div>

      {/* Center Desktop Timeline Node */}
      <div className="hidden items-center justify-center lg:order-2 lg:flex">
        <span aria-hidden="true" className="relative flex items-center justify-center">
          {milestone.active && (
            <span className="os-ring absolute size-13.5 rounded-full bg-[#f4a261]/50" />
          )}
          <span
            className={`os-node relative block rounded-full ${
              milestone.active
                ? "size-13.5 border-12 border-[#f4a261] bg-white"
                : "size-8.75 bg-[#537895]"
            }`}
          />
        </span>
      </div>

      {/* Right Column (Desktop) */}
      <div
        className={`flex ${
          isLeftImage
            ? "lg:justify-start"
            : "order-1 lg:order-3 lg:justify-start"
        }`}
      >
        {isLeftImage ? (
          textBlock(false, true)
        ) : (
          <div className="os-img os-img-r relative h-55 w-full max-w-90.5 overflow-hidden rounded-[18px] shadow-[0_24px_44px_-26px_rgba(9,32,63,0.7)] sm:h-67.5">
            <Image
              src={milestone.image}
              alt={milestone.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, 362px"
              className="-scale-x-100 object-cover"
            />
          </div>
        )}
      </div>
    </article>
  );
}

export default function OurStorySection() {
  const { ref: headRef, inView: headInView } = useInView<HTMLDivElement>(0.4);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Garis timeline terisi mengikuti scroll
  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
      el.style.setProperty("--p", String(p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      aria-labelledby="our-story-heading"
      className="relative w-full overflow-hidden bg-[#f3f3f3] py-14 sm:py-20 lg:py-0"
    >
      <style>{STYLES}</style>

      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -right-20 size-90 rounded-full bg-[#f4a261]/15 blur-3xl" />
        <div className="absolute bottom-20 -left-24 size-100 rounded-full bg-[#537895]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-360 px-6 sm:px-12 lg:min-h-404 lg:px-17.5 lg:pt-20.5 lg:pb-24">
        {/* Section Header */}
        <div
          ref={headRef}
          className={`mx-auto flex max-w-109 flex-col items-center gap-2 text-center lg:max-w-130 ${
            headInView ? "os-head-in" : ""
          }`}
        >
          <div className="os-reveal flex items-center gap-3">
            <span
              aria-hidden="true"
              className="block h-0.5 w-8 shrink-0 bg-[#f4a261]"
            />
            <span className="font-inter text-base leading-normal font-semibold text-[#537895] sm:text-[20px]">
              Our Story
            </span>
          </div>

          <h2
            id="our-story-heading"
            className="font-poppins text-[32px] leading-[1.3] font-semibold text-[#537895] sm:text-[40px] lg:text-[48px] lg:leading-[1.38]"
          >
            <span className="os-word">
              <span style={{ ["--d" as string]: "100ms" }}>Milestones</span>
            </span>{" "}
            <span className="os-word">
              <span style={{ ["--d" as string]: "180ms" }}>That</span>
            </span>{" "}
            <span className="os-word text-[#f4a261]">
              <span style={{ ["--d" as string]: "280ms" }}>Define</span>
            </span>{" "}
            <span className="os-word text-[#f4a261]">
              <span style={{ ["--d" as string]: "360ms" }}>Us</span>
            </span>
          </h2>

          <p
            className="os-reveal mt-1 font-poppins text-[15px] leading-relaxed text-[#626363] sm:text-base"
            style={{ ["--d" as string]: "450ms" }}
          >
            From hotels and cafes to hospitals, corporate pantries, and homes,
            here is what we bring to every kitchen.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-10 lg:mt-22.5">
          {/* Desktop Center Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#ff7100]/20 lg:block"
          >
            <div
              className="h-full w-full origin-top bg-[#ff7100]"
              style={{ transform: "scaleY(var(--p, 0))" }}
            />
          </div>

          {/* Mobile / Tablet Left Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4.5 w-px bg-[#ff7100]/20 lg:hidden"
          >
            <div
              className="h-full w-full origin-top bg-[#ff7100]"
              style={{ transform: "scaleY(var(--p, 0))" }}
            />
          </div>

          <div className="flex flex-col gap-10 lg:gap-8.75">
            {STORY_MILESTONES.map((milestone) => (
              <MilestoneItem key={milestone.id} milestone={milestone} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
