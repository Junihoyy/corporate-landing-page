"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ServiceIcon from "./ServiceIcon";
import { SERVICES_LIST } from "./servicesData";

const STYLES = `
@keyframes sh-word {
  from { transform: translateY(110%); }
  to { transform: none; }
}
@keyframes sh-fade {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
@keyframes sh-rise {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: none; }
}
@keyframes sh-orb {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(34px, -22px) scale(1.14); }
}
@keyframes sh-drift {
  from { background-position: 0 0; }
  to { background-position: 52px 52px; }
}
@keyframes sh-line {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
.sh-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.1em; }
.sh-word > span {
  display: inline-block;
  animation: sh-word 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0ms);
}
.sh-fade { animation: sh-fade 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: var(--d, 0ms); }
.sh-rise { animation: sh-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both; }
.sh-orb { animation: sh-orb 10s ease-in-out infinite; }
.sh-grid { animation: sh-drift 14s linear infinite; }
.sh-line { transform-origin: center; animation: sh-line 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.7s both; }
@media (prefers-reduced-motion: reduce) {
  .sh-word > span, .sh-fade, .sh-rise, .sh-line { animation: none; }
  .sh-orb, .sh-grid { animation: none; }
}
`;

export default function ServicesHeroBanner() {
  const [activeServiceId, setActiveServiceId] = useState<string>(
    SERVICES_LIST[0].id,
  );
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleSelectService = (serviceId: string) => {
    setActiveServiceId(serviceId);
    const target = document.getElementById(serviceId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  // Scroll-spy: menandai layanan yang sedang tampil di layar
  useEffect(() => {
    const elements = SERVICES_LIST.map((s) =>
      document.getElementById(s.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveServiceId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Jaga tombol aktif tetap terlihat di bar yang bisa digeser
  useEffect(() => {
    const scroller = scrollerRef.current;
    const button = itemRefs.current[activeServiceId];
    if (!scroller || !button) return;
    const left = button.offsetLeft - (scroller.clientWidth - button.clientWidth) / 2;
    scroller.scrollTo({
      left,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [activeServiceId]);

  return (
    <section aria-labelledby="services-page-heading" className="w-full bg-white">
      <style>{STYLES}</style>

      {/* Blue Header Banner */}
      <div className="relative w-full overflow-hidden bg-linear-to-br from-[#46687f] via-[#537895] to-[#3d5c75]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="sh-grid absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
              maskImage:
                "radial-gradient(ellipse at 50% 40%, black 20%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 40%, black 20%, transparent 75%)",
            }}
          />
          <div className="sh-orb absolute -top-24 -left-16 size-72 rounded-full bg-[#f4a261]/30 blur-3xl" />
          <div
            className="sh-orb absolute -right-20 -bottom-28 size-80 rounded-full bg-[#9cc4e4]/30 blur-3xl"
            style={{ animationDelay: "-5s" }}
          />
        </div>

        <div className="relative mx-auto flex min-h-42.5 w-full max-w-360 flex-col items-center gap-2 px-6 pt-10 pb-20 sm:min-h-52.5 sm:px-12 sm:pt-12 sm:pb-24 lg:h-72.5 lg:px-17.5 lg:pt-13.75 lg:pb-0">
          <nav
            aria-label="Breadcrumb"
            className="sh-fade font-poppins text-[13px] font-medium text-white/80 sm:text-sm"
            style={{ ["--d" as string]: "100ms" }}
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#f4a261] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/50">
                /
              </li>
              <li aria-current="page" className="text-white">
                Services
              </li>
            </ol>
          </nav>

          <h1
            id="services-page-heading"
            className="text-center font-poppins text-[32px] leading-normal font-semibold text-white sm:text-[40px] lg:text-[48px]"
          >
            <span className="sh-word">
              <span style={{ ["--d" as string]: "200ms" }}>Our</span>
            </span>{" "}
            <span className="sh-word">
              <span style={{ ["--d" as string]: "290ms" }}>Service</span>
            </span>{" "}
            <span className="sh-word text-[#f4a261]">
              <span style={{ ["--d" as string]: "400ms" }}>Details</span>
            </span>
          </h1>

          <span
            aria-hidden="true"
            className="sh-line block h-0.5 w-16 rounded-full bg-[#f4a261]"
          />
        </div>
      </div>

      {/* Floating Quick-Jump Service Category Bar */}
      <div className="sh-rise mx-auto -mt-12 w-full max-w-360 px-4 sm:-mt-14 sm:px-8 lg:-mt-30 lg:px-15">
        <nav
          aria-label="Service quick navigation"
          className="relative rounded-[17px] bg-white px-3 py-3 shadow-[0_24px_50px_-24px_rgba(9,32,63,0.35)] sm:px-4.5 sm:py-3"
        >
          <div
            ref={scrollerRef}
            className="relative flex items-stretch overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SERVICES_LIST.map((service) => {
              const isActive = activeServiceId === service.id;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    itemRefs.current[service.id] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectService(service.id)}
                  aria-current={isActive ? "true" : undefined}
                  className="group relative flex w-42.5 shrink-0 cursor-pointer flex-col items-center justify-center border-r-2 border-[#09203f]/15 px-3 py-1.25 transition-colors last:border-r-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4a261] sm:w-50.25"
                >
                  <span
                    className={`relative flex size-13.5 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:scale-105 sm:size-15 ${
                      isActive
                        ? "bg-[#f4a261] shadow-[0_14px_24px_-12px_rgba(244,162,97,0.95)]"
                        : "bg-[#537895]"
                    }`}
                  >
                    <ServiceIcon
                      name={service.iconName}
                      className="size-6.5 sm:size-7"
                    />
                  </span>
                  <span
                    className={`mt-2.5 text-center font-poppins text-[16px] leading-normal font-bold transition-colors sm:text-[20px] ${
                      isActive
                        ? "text-[#09203f]"
                        : "text-[#09203f]/50 group-hover:text-[#09203f]/80"
                    }`}
                  >
                    {service.shortTitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-1 block h-0.5 w-10 origin-center rounded-full bg-[#f4a261] transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </section>
  );
}
