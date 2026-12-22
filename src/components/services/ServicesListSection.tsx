"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ServiceIcon from "./ServiceIcon";
import { SERVICES_LIST, type ServiceDetailItem } from "./servicesData";

/** Menandai kapan sebuah elemen pertama kali masuk viewport. */
function useInView<T extends HTMLElement>(threshold = 0.25) {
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
.sl-reveal {
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.sl-in .sl-reveal { opacity: 1; transform: none; }

.sl-bullet {
  opacity: 0;
  transform: translateX(var(--dx, 24px));
  transition:
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.sl-in .sl-bullet { opacity: 1; transform: none; }

.sl-img { transition: clip-path 1.1s cubic-bezier(0.22, 1, 0.36, 1); }
.sl-img-l { clip-path: inset(0 100% 0 0); }
.sl-img-r { clip-path: inset(0 0 0 100%); }
.sl-in .sl-img { clip-path: inset(0 0 0 0); }

.sl-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 45%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transform: translateX(-140%) skewX(-20deg);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.sl-art:hover .sl-photo::after { transform: translateX(320%) skewX(-20deg); }

@keyframes sl-ring {
  0% { transform: scale(1); opacity: 0.55; }
  80%, 100% { transform: scale(1.5); opacity: 0; }
}
@keyframes sl-shine {
  0% { transform: translateX(-130%) skewX(-20deg); }
  60%, 100% { transform: translateX(260%) skewX(-20deg); }
}
.sl-ring { animation: sl-ring 2.6s cubic-bezier(0, 0, 0.2, 1) infinite; }
.sl-cta::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 40%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: sl-shine 3.6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .sl-reveal, .sl-bullet { opacity: 1; transform: none; transition: none; }
  .sl-img-l, .sl-img-r { clip-path: none; transition: none; }
  .sl-photo::after { display: none; }
  .sl-ring { animation: none; }
  .sl-cta::after { animation: none; }
}
`;

function ServiceArticle({
  service,
  index,
}: {
  service: ServiceDetailItem;
  index: number;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  const isRightImage = service.imageSide === "right";
  const total = SERVICES_LIST.length;

  return (
    <article
      ref={ref}
      id={service.id}
      className={`sl-art grid scroll-mt-30 grid-cols-1 items-center gap-8 lg:gap-7 ${
        isRightImage
          ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,602px)]"
          : "lg:grid-cols-[minmax(0,602px)_minmax(0,1fr)]"
      } ${inView ? "sl-in" : ""}`}
    >
      {/* Service Visual */}
      <div
        className={isRightImage ? "lg:order-2 lg:flex lg:justify-end" : ""}
      >
        <div
          className={`sl-img ${
            isRightImage ? "sl-img-r" : "sl-img-l"
          } sl-photo group relative aspect-602/449 w-full max-w-150.5 overflow-hidden rounded-[18px] shadow-[0_34px_60px_-34px_rgba(9,32,63,0.75)]`}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 602px"
            className={`object-cover transition-transform duration-1000 ease-out group-hover:scale-105 ${
              isRightImage ? "-scale-x-100 group-hover:-scale-x-105" : ""
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-[#09203f]/45 via-transparent to-transparent"
          />
          <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 font-poppins text-[13px] font-semibold text-[#09203f] shadow-md backdrop-blur-sm">
            <span className="text-[#f4a261]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="text-[#09203f]/30">
              /
            </span>
            <span className="text-[#09203f]/60">
              {String(total).padStart(2, "0")}
            </span>
          </span>
        </div>
      </div>

      {/* Service Content */}
      <div
        className={`flex flex-col items-start ${
          isRightImage ? "lg:order-1 lg:max-w-157.75" : "lg:max-w-158.25"
        }`}
      >
        {/* Icon + Heading */}
        <div
          className="sl-reveal flex items-center gap-3"
          style={{ ["--d" as string]: "150ms" }}
        >
          <div className="relative flex size-17 shrink-0 items-center justify-center rounded-full bg-[#537895] text-white sm:size-20">
            <span
              aria-hidden="true"
              className="sl-ring absolute inset-0 rounded-full bg-[#537895]/50"
            />
            <ServiceIcon
              name={service.iconName}
              className="relative size-8 sm:size-9"
            />
          </div>
          <h2 className="font-poppins text-[22px] leading-normal font-bold text-[#09203f] sm:text-[24px]">
            {service.title}
          </h2>
        </div>

        {/* Description */}
        <p
          className="sl-reveal mt-4 font-poppins text-[14px] leading-[1.6] text-[#537895] sm:mt-3.5 sm:pl-2.5"
          style={{ ["--d" as string]: "260ms" }}
        >
          {service.descriptionParts.map((part, partIndex) => (
            <span
              key={`${service.id}-desc-${partIndex}`}
              className={part.highlight ? "font-medium text-[#09203f]" : undefined}
            >
              {part.text}
            </span>
          ))}
        </p>

        {/* Bullet List */}
        <ul className="mt-4 flex flex-col font-poppins text-[14px] leading-8.5 text-[#537895] sm:pl-2.5 sm:leading-10">
          {service.bullets.map((bullet, bulletIndex) => (
            <li
              key={`${service.id}-bullet-${bulletIndex}`}
              className="sl-bullet flex items-start gap-2.5"
              style={{
                ["--d" as string]: `${360 + bulletIndex * 90}ms`,
                ["--dx" as string]: isRightImage ? "-24px" : "24px",
              }}
            >
              <span
                aria-hidden="true"
                className="mt-2.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#fb0]/25 text-[#d99a00] sm:mt-3"
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Contact Us CTA */}
        <Link
          href="/contact"
          className="sl-reveal group mt-5 inline-flex items-center gap-3 rounded-[25px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] sm:mt-3.5 sm:pl-2.5"
          style={{ ["--d" as string]: "700ms" }}
        >
          <span className="sl-cta relative inline-flex h-12.5 w-40 items-center justify-center overflow-hidden rounded-[18px] bg-[#537895] px-2.5 font-montserrat text-[18px] leading-normal font-semibold text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#466883] group-hover:shadow-[0_14px_24px_-12px_rgba(83,120,149,0.9)]">
            Contact Us
          </span>
          <Image
            src="/images/home/hero-cta-arrow.svg"
            alt=""
            width={50}
            height={50}
            aria-hidden="true"
            className="size-12.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </Link>
      </div>
    </article>
  );
}

export default function ServicesListSection() {
  return (
    <section
      aria-label="Service details list"
      className="w-full bg-white pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-25 lg:pb-16"
    >
      <style>{STYLES}</style>

      <div className="mx-auto flex w-full max-w-360 flex-col gap-16 px-6 sm:gap-20 sm:px-12 lg:gap-28.25 lg:px-17.5">
        {SERVICES_LIST.map((service, index) => (
          <ServiceArticle key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
