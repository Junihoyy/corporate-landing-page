"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import ServiceIcon from "./ServiceIcon";
import { SERVICES_LIST } from "./servicesData";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ServicesListSection() {
  const reduce = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState<string>(SERVICES_LIST[0].id);
  const chipScrollerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Menandai layanan yang sedang berada di area baca
  useEffect(() => {
    const elements = SERVICES_LIST.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Pada layar kecil, jaga chip aktif tetap terlihat di bar yang bisa digeser
  useEffect(() => {
    const scroller = chipScrollerRef.current;
    const chip = chipRefs.current[activeId];
    if (!scroller || !chip) return;
    const left = chip.offsetLeft - (scroller.clientWidth - chip.clientWidth) / 2;
    scroller.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [activeId, reduce]);

  return (
    <section aria-label="Service details" className="w-full bg-[#f5f5f5]">
      {/* Navigasi layanan untuk layar kecil: menempel di bawah navbar */}
      <nav
        aria-label="Services"
        className="sticky top-16 z-30 border-b border-[#d9d9d9] bg-white/95 backdrop-blur lg:hidden"
      >
        <div
          ref={chipScrollerRef}
          className="relative flex gap-2 overflow-x-auto px-6 py-3 sm:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SERVICES_LIST.map((service) => {
            const isActive = activeId === service.id;
            return (
              <a
                key={service.id}
                ref={(el) => {
                  chipRefs.current[service.id] = el;
                }}
                href={`#${service.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 rounded-full border px-4 py-2 font-poppins text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
                  isActive
                    ? "border-[#537895] bg-[#537895] text-white"
                    : "border-[#d9d9d9] bg-white text-[#3f4f5d] hover:border-[#537895]"
                }`}
              >
                {service.shortTitle}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-12 sm:py-16 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:px-[70px] lg:py-[96px]">
        {/* Navigasi layanan untuk layar lebar: menempel di sisi kiri */}
        <nav
          aria-label="Services"
          className="hidden lg:sticky lg:top-24 lg:block lg:self-start"
        >
          <p className="font-poppins text-sm font-semibold text-[#537895]">
            On this page
          </p>
          <ul className="mt-4 flex flex-col border-l border-[#d9d9d9]">
            {SERVICES_LIST.map((service) => {
              const isActive = activeId === service.id;
              return (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`-ml-px block border-l-2 py-2.5 pl-4 font-poppins text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
                      isActive
                        ? "border-[#537895] font-semibold text-[#537895]"
                        : "border-transparent text-[#3f4f5d] hover:text-[#537895]"
                    }`}
                  >
                    {service.shortTitle}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Daftar layanan */}
        <div className="flex flex-col gap-6">
          {SERVICES_LIST.map((service) => (
            <motion.article
              key={service.id}
              id={service.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className={`scroll-mt-32 rounded-2xl border border-[#d9d9d9] bg-white p-6 sm:p-8 lg:scroll-mt-24 ${
                service.image
                  ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-8"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-start gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-[#537895] text-white">
                    <ServiceIcon name={service.iconName} className="size-7" />
                  </span>
                  <div>
                    <h2 className="font-poppins text-[22px] font-bold leading-snug text-[#09203f] sm:text-[26px]">
                      {service.title}
                    </h2>
                    <p className="mt-2 max-w-[620px] font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 font-poppins text-[15px] leading-6 text-[#3f4f5d]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#537895]/10 text-[#537895]"
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#e5e5e5] pt-5">
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 font-poppins text-[15px] font-semibold text-[#537895] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                  >
                    Ask our team about this service
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </div>
              </div>

              {service.image && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[240px]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt ?? service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
