"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { CalendarDays, MapPin } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

type Category = "Installation" | "Cooking Equipment" | "Stainless Steel";
type Filter = "All" | Category;

interface ProjectItem {
  /** Dipakai sebagai anchor, mis. /projects#bumn. Samakan dengan tautan di Home. */
  id: string;
  title: string;
  category: Category;
  location: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
}

const CATEGORIES: Category[] = ["Installation", "Cooking Equipment", "Stainless Steel"];

/**
 * Dua proyek pertama sama dengan section Recent Projects di Home.
 * Empat proyek berikutnya adalah CONTOH. Ganti dengan proyek asli (judul, lokasi,
 * tahun, foto) atau hapus, karena halaman proyek perusahaan hanya bernilai
 * jika isinya benar. Tiap proyek sebaiknya punya foto sendiri.
 */
const PROJECTS: ProjectItem[] = [
  {
    id: "bumn",
    title: "BUMN",
    category: "Installation",
    location: "Jakarta Barat, Cigombong",
    year: "2023 - 2024",
    description:
      "Complete commercial kitchen installation: equipment positioning, utility connections, and on-site testing.",
    image: "/images/home/project-bumn-installation.png",
    imageAlt: "Technician installing commercial kitchen equipment",
  },
  {
    id: "hotel-all-season",
    title: "Hotel All Season",
    category: "Cooking Equipment",
    location: "Jakarta Barat, Cigombong",
    year: "2023 - 2024",
    description:
      "Cooking equipment and stainless steel cabinet sinks supplied and fitted for the hotel kitchen, made to suit its existing layout.",
    image: "/images/home/project-hotel-kitchen.png",
    imageAlt: "Completed hotel kitchen with a stainless steel cooking line",
  },
  {
    id: "stainless-workstation",
    title: "Stainless Workstation",
    category: "Stainless Steel",
    location: "Tangerang",
    year: "2024",
    description:
      "Custom food-grade stainless steel workstations fabricated to fit the kitchen layout.",
    image: "/images/home/why-choose-workshop.png",
    imageAlt: "Stainless steel kitchen fabrication workshop",
  },
  {
    id: "commercial-cooking-line",
    title: "Commercial Cooking Line",
    category: "Cooking Equipment",
    location: "Jakarta Pusat",
    year: "2025",
    description:
      "Cooking line configuration planned around service volume, with exhaust hood coordination.",
    image: "/images/home/about-kitchen-products.png",
    imageAlt: "Commercial stainless steel kitchen product line",
  },
  {
    id: "precision-setup",
    title: "Precision Setup",
    category: "Installation",
    location: "Jakarta Selatan",
    year: "2024",
    description: "Equipment installation and testing before handover.",
    image: "/images/services/service-installation-technician.png",
    imageAlt: "Technician holding installation fittings in a professional kitchen",
  },
  {
    id: "equipment-care",
    title: "Equipment Care",
    category: "Stainless Steel",
    location: "Bekasi",
    year: "2025",
    description:
      "Maintenance support that keeps stainless steel kitchen equipment reliable.",
    image: "/images/home/services-maintenance.png",
    imageAlt: "Technician maintaining professional kitchen equipment",
  },
];

const INITIAL_COUNT = 4;

export default function ProjectGallerySection() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);

  const filters = useMemo(
    () =>
      (["All", ...CATEGORIES] as Filter[]).map((filter) => ({
        filter,
        count:
          filter === "All"
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.category === filter).length,
      })),
    [],
  );

  const filtered = useMemo(
    () => (active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active)),
    [active],
  );
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      };

  const selectFilter = (filter: Filter) => {
    setActive(filter);
    setExpanded(false);
  };

  return (
    <section
      aria-labelledby="projects-gallery-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="max-w-[720px]"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Project Gallery
          </motion.p>
          <motion.h2
            variants={item}
            id="projects-gallery-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Built for the way you work
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-4 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
          >
            Commercial kitchen installations, custom stainless steel work, and
            cooking equipment projects.
          </motion.p>
        </motion.div>

        {/* Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-3 lg:mt-10"
        >
          {filters.map(({ filter, count }) => {
            const selected = filter === active;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => selectFilter(filter)}
                className={`min-h-11 rounded-full border px-5 font-poppins text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
                  selected
                    ? "border-[#537895] bg-[#537895] text-white"
                    : "border-[#d9d9d9] bg-white text-[#537895] hover:border-[#537895]"
                }`}
              >
                {filter === "All" ? "All projects" : filter}
                <span className={`ml-2 text-sm font-medium ${selected ? "text-white" : "text-[#5f6b76]"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Daftar proyek */}
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <article
                  id={project.id}
                  className="group scroll-mt-28 overflow-hidden rounded-2xl border border-[#d9d9d9] bg-white transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(9,32,63,0.08)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 620px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#09203f]/80 px-3 py-1.5 font-poppins text-xs font-medium text-white">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-poppins text-[13px] font-medium text-[#537895]">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-4" aria-hidden="true" />
                        {project.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4" aria-hidden="true" />
                        {project.location}
                      </span>
                    </div>
                    <h3 className="mt-3 font-poppins text-[22px] font-bold leading-snug text-[#09203f] sm:text-[24px]">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                      {project.description}
                    </p>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Jumlah dan tombol tampilkan lebih banyak */}
        <div className="mt-10 flex flex-col items-center gap-4 lg:mt-12">
          <p
            aria-live="polite"
            className="font-poppins text-sm text-[#5f6b76]"
          >
            Showing {visible.length} of {filtered.length} projects
          </p>
          {filtered.length > INITIAL_COUNT && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((current) => !current)}
              className="inline-flex h-12 items-center rounded-full border border-[#537895] px-8 font-montserrat text-base font-semibold text-[#537895] transition-colors duration-200 hover:bg-[#537895] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
            >
              {expanded ? "Show fewer projects" : "Show more projects"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
