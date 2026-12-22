"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface WorkStep {
  step: string;
  title: string;
  description: string;
}

const WORK_STEPS: WorkStep[] = [
  {
    step: "STEP 1",
    title: "Consultation & Needs Assessment",
    description:
      "We start by understanding your kitchen needs, from capacity and workflow to the type of menu you serve.",
  },
  {
    step: "STEP 2",
    title: "Equipment Supply & Installation",
    description:
      "We provide high-quality kitchen equipment and handle the installation to ensure everything is ready to use.",
  },
  {
    step: "STEP 3",
    title: "Inspection & Handover",
    description:
      "Each piece of equipment is thoroughly inspected before handover, ensuring your kitchen runs smoothly from day one.",
  },
];

const AUTOPLAY_MS = 3200;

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
.hw-reveal {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.hw-in .hw-reveal { opacity: 1; transform: none; }

.hw-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; }
.hw-word > span {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.hw-in .hw-word > span { transform: none; }

.hw-line {
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
}
.hw-in .hw-line { transform: scaleX(1); }

@keyframes hw-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes hw-chevron {
  0%, 100% { transform: translateX(0); opacity: 0.55; }
  50% { transform: translateX(6px); opacity: 1; }
}
@keyframes hw-ring {
  0% { transform: scale(1); opacity: 0.6; }
  80%, 100% { transform: scale(1.7); opacity: 0; }
}
@keyframes hw-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}
.hw-bar { transform-origin: left; animation: hw-bar ${AUTOPLAY_MS}ms linear forwards; }
.hw-chevron { animation: hw-chevron 1.6s ease-in-out infinite; }
.hw-ring { animation: hw-ring 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
.hw-float { animation: hw-float 6s ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .hw-reveal, .hw-word > span, .hw-line { opacity: 1; transform: none; transition: none; }
  .hw-bar { animation: none; transform: scaleX(1); }
  .hw-chevron, .hw-ring, .hw-float { animation: none; }
}
`;

export default function HowWeWorkSection() {
  const { ref, inView } = useInView<HTMLElement>();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Highlight berpindah otomatis antar langkah
  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % WORK_STEPS.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [inView, paused]);

  return (
    <section
      ref={ref}
      aria-labelledby="how-we-works-heading"
      className={`relative w-full overflow-x-clip bg-white py-14 sm:py-20 lg:py-0 ${
        inView ? "hw-in" : ""
      }`}
    >
      <style>{STYLES}</style>

      {/* Soft background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(83,120,149,0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at 30% 40%, black 10%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 30% 40%, black 10%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-360 px-6 sm:px-12 lg:min-h-154.75 lg:px-17.75 lg:pt-21.25 lg:pb-30">
        {/* Header */}
        <div className="max-w-218.75">
          <div className="hw-reveal flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hw-line block h-0.5 w-8 shrink-0 bg-[#f4a261]"
            />
            <span className="font-inter text-base leading-normal font-semibold text-[#537895] sm:text-[20px]">
              How We Works
            </span>
          </div>

          <h2
            id="how-we-works-heading"
            className="mt-0.5 font-poppins text-[32px] leading-[1.24] font-bold text-[#537895] sm:text-[40px] lg:text-[48px] lg:leading-16.5"
          >
            <span className="hw-word">
              <span style={{ ["--d" as string]: "100ms" }}>How</span>
            </span>{" "}
            <span className="hw-word">
              <span style={{ ["--d" as string]: "180ms" }}>We</span>
            </span>{" "}
            <span className="hw-word">
              <span style={{ ["--d" as string]: "260ms" }}>Deliver</span>
            </span>{" "}
            <span className="hw-word text-[#f4a261]">
              <span style={{ ["--d" as string]: "360ms" }}>Kitchen</span>
            </span>{" "}
            <span className="hw-word text-[#f4a261]">
              <span style={{ ["--d" as string]: "440ms" }}>Solutions</span>
            </span>
          </h2>
        </div>

        {/* 3-Step Workflow */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-17 lg:flex lg:items-start lg:gap-0 lg:pl-13">
          {WORK_STEPS.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={item.step}
                className="hw-reveal flex flex-col lg:flex-row lg:items-start"
                style={{ ["--d" as string]: `${500 + index * 140}ms` }}
              >
                <article
                  onMouseEnter={() => {
                    setActive(index);
                    setPaused(true);
                  }}
                  onMouseLeave={() => setPaused(false)}
                  className="relative flex w-full flex-col items-start gap-4.5 lg:w-76.5"
                >
                  {/* Ghost number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-6 right-0 font-poppins text-[84px] leading-none font-extrabold text-transparent transition-all duration-500 select-none ${
                      isActive ? "-translate-y-1 opacity-100" : "opacity-60"
                    }`}
                    style={{
                      WebkitTextStroke: isActive
                        ? "1.5px rgba(244,162,97,0.7)"
                        : "1.5px rgba(83,120,149,0.2)",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`relative inline-flex items-center justify-center rounded-[16.18px] px-3 py-0.5 font-poppins text-[18px] leading-[30.5px] font-medium transition-all duration-500 sm:text-[20px] ${
                      isActive
                        ? "bg-[#537895] text-white shadow-[0_12px_24px_-12px_rgba(83,120,149,0.9)]"
                        : "text-[#09203f]"
                    }`}
                  >
                    {item.step}
                  </span>

                  <h3
                    className={`max-w-61.75 font-poppins text-[22px] leading-[30.5px] font-bold transition-colors duration-500 sm:text-[25px] ${
                      isActive ? "text-[#537895]" : "text-[#09203f]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="font-poppins text-[16px] leading-7 font-medium text-[#537895] sm:text-[18px] sm:leading-[30.5px]">
                    {item.description}
                  </p>

                  {/* Progress bar */}
                  <span
                    aria-hidden="true"
                    className="relative mt-1 block h-0.5 w-full overflow-hidden rounded-full bg-[#537895]/15"
                  >
                    {isActive && (
                      <span
                        key={`${index}-${paused}`}
                        className={`absolute inset-0 rounded-full bg-[#f4a261] ${
                          paused ? "" : "hw-bar"
                        }`}
                      />
                    )}
                  </span>
                </article>

                {/* Step Arrow Separator */}
                {index === 0 && (
                  <div
                    aria-hidden="true"
                    className="relative mx-3 hidden size-13.5 shrink-0 items-center justify-center rounded-full bg-[#f4a261] font-poppins text-[32px] leading-none font-extrabold text-white lg:mt-[-10px] lg:flex"
                  >
                    <span className="hw-ring absolute inset-0 rounded-full bg-[#f4a261]/60" />
                    <span className="relative">&gt;&gt;</span>
                  </div>
                )}

                {index === 1 && (
                  <div
                    aria-hidden="true"
                    className="hw-chevron mx-4.5 hidden shrink-0 items-center justify-center font-poppins text-[37px] leading-none font-extrabold text-[#f4a261] lg:mt-[-4px] lg:flex"
                  >
                    &gt;&gt;
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom-Right Decorative Furniture Group (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -bottom-23.75 z-10 hidden h-72.5 w-92.5 xl:block"
        >
          <div className="relative size-full">
            <div className="hw-float absolute top-0 right-0">
              <Image
                src="/images/about/projects-decor-top.png"
                alt=""
                width={285}
                height={285}
                className="h-71.25 w-71.25 object-contain drop-shadow-[5px_5px_9px_rgba(0,0,0,0.15)]"
              />
            </div>
            <div
              className="hw-float absolute bottom-0 left-0"
              style={{ animationDelay: "-3s" }}
            >
              <Image
                src="/images/about/projects-decor-bottom.png"
                alt=""
                width={172}
                height={226}
                className="h-56.5 w-43 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
