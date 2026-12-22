"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowRight, Clock, LayoutGrid, MapPin, type LucideIcon } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface Project {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  duration: string;
  year: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  serviceLabel: string;
}

const PROJECTS: Project[] = [
  {
    id: "bumn",
    title: "BUMN",
    description:
      "Complete commercial kitchen installation: equipment positioning, utility connections, and on-site testing, delivered within one month.",
    location: "Jakarta Barat, Cigombong",
    category: "Commercial Kitchen Installation",
    duration: "1 Month",
    year: "2023 - 2024",
    image: "/images/home/project-bumn-installation.png",
    imageAlt: "Technician installing and servicing commercial kitchen equipment",
    imageSide: "left",
    serviceLabel: "Installation & Setup",
  },
  {
    id: "hotel-all-season",
    title: "Hotel All Season",
    description:
      "Cooking equipment and stainless steel cabinet sinks supplied and fitted for the hotel kitchen, made to suit its existing layout.",
    location: "Jakarta Barat, Cigombong",
    category: "Cooking Equipment",
    duration: "1 Month",
    year: "2023 - 2024",
    image: "/images/home/project-hotel-kitchen.png",
    imageAlt:
      "Completed stainless steel hotel commercial kitchen with cooking equipment",
    imageSide: "right",
    serviceLabel: "Stainless Steel Cabinet Sink",
  },
];

const META: { key: "location" | "category" | "duration"; label: string; icon: LucideIcon }[] = [
  { key: "location", label: "Location", icon: MapPin },
  { key: "category", label: "Category", icon: LayoutGrid },
  { key: "duration", label: "Duration", icon: Clock },
];

/** True jika lebar layar minimal 1024px (dipakai untuk efek kartu bertumpuk). */
function subscribe(callback: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function useIsDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

export default function RecentProjects() {
  const reduce = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();

  // Kartu pertama mengecil dan meredup saat kartu kedua menumpuknya.
  const secondRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: coverProgress } = useScroll({
    target: secondRef,
    offset: ["start end", "start 140px"],
  });
  const firstScale = useTransform(coverProgress, [0, 1], [1, 0.94]);
  const firstFilter = useTransform(coverProgress, [0, 1], ["brightness(1)", "brightness(0.75)"]);
  const stacking = isDesktop && !reduce;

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
  const bar: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { scaleX: 0 },
        show: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="recent-projects-heading"
      className="w-full overflow-x-clip bg-[#537895] py-16 sm:py-20 lg:py-[84px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Judul */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto flex max-w-[680px] flex-col items-center text-center"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-white sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Recent Projects
          </motion.p>

          <h2
            id="recent-projects-heading"
            className="mt-2 font-poppins text-[32px] font-bold leading-[1.2] text-white sm:text-[40px] lg:text-[48px]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block">
                Our Completed Projects
              </motion.span>
            </span>
          </h2>

          <motion.span
            variants={bar}
            aria-hidden="true"
            className="mt-3 block h-1 w-20 origin-left rounded-full bg-[#f4a261]"
          />

          <motion.p
            variants={item}
            className="mt-5 max-w-[520px] font-poppins text-sm leading-[26px] text-white/90 sm:text-base sm:leading-7"
          >
            A look at kitchens we have installed and equipped for our clients.
          </motion.p>
        </motion.div>

        {/* Kartu proyek: bertumpuk saat di-scroll pada layar lebar */}
        <div className="mt-10 flex flex-col gap-8 lg:mt-[60px]">
          {PROJECTS.map((project, index) => {
            const imageOnRight = project.imageSide === "right";
            return (
              <motion.div
                key={project.id}
                ref={index === 1 ? secondRef : undefined}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.8, ease: EASE }}
                style={
                  index === 0 && stacking
                    ? { scale: firstScale, filter: firstFilter, transformOrigin: "top center" }
                    : undefined
                }
                className={`rounded-[24px] lg:sticky lg:bg-[#f4a261] ${
                  index === 0 ? "lg:top-[120px]" : "lg:top-[140px]"
                } ${imageOnRight ? "lg:pl-5" : "lg:pr-5"}`}
              >
                <article
                  className="group grid rounded-[24px] bg-[#3f5974] p-3 sm:p-[18px] lg:h-[386px] lg:grid-cols-[543px_minmax(0,1fr)] lg:gap-[44px]"
                >
                  {/* Foto */}
                  <div
                    className={`relative min-h-[255px] overflow-hidden rounded-br-[24px] rounded-tl-[72px] sm:min-h-[350px] lg:min-h-0 lg:rounded-tl-[96px] ${
                      imageOnRight ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 543px"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 sm:bottom-4 sm:left-4">
                      <span className="rounded-full border border-white/80 bg-[#09203f]/75 px-3 py-1.5 font-poppins text-xs font-medium text-white">
                        {project.year}
                      </span>
                      <span className="rounded-full border border-white/80 bg-[#09203f]/75 px-3 py-1.5 font-poppins text-xs font-medium text-white">
                        {project.serviceLabel}
                      </span>
                    </div>
                  </div>

                  {/* Isi */}
                  <div
                    className={`flex min-w-0 flex-col justify-center px-1 py-4 sm:px-4 lg:py-0 ${
                      imageOnRight ? "lg:order-1 lg:pl-[14px]" : "lg:pr-[28px]"
                    }`}
                  >
                    <h3 className="font-poppins text-[28px] font-bold leading-tight text-white sm:text-[36px]">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-[500px] font-poppins text-[15px] leading-6 text-white/90">
                      {project.description}
                    </p>

                    <dl className="mt-6 flex flex-col gap-3 font-poppins text-sm">
                      {META.map(({ key, label, icon: Icon }) => (
                        <div key={key} className="flex items-start gap-3">
                          <dt className="flex w-[104px] shrink-0 items-center gap-2 text-white/75">
                            <Icon className="size-4" aria-hidden="true" />
                            {label}
                          </dt>
                          <dd className="font-medium text-white">{project[key]}</dd>
                        </div>
                      ))}
                    </dl>

                    <Link
                      href={`/projects#${project.id}`}
                      className="group/link mt-6 inline-flex w-fit items-center gap-3 font-poppins text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Learn more
                      <span className="sr-only"> about {project.title}</span>
                      <span
                        aria-hidden="true"
                        className="grid size-9 place-items-center rounded-full bg-[#f4a261] text-[#16283b] transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none"
                      >
                        <ArrowRight className="size-4" />
                      </span>
                    </Link>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center lg:mt-12">
          <ArrowLink href="/projects">View All Projects</ArrowLink>
        </div>
      </div>
    </section>
  );
}
