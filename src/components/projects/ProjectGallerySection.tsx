"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type ProjectCategory =
  | "All Project"
  | "Installation"
  | "Cooking Equipment"
  | "Stainless Steel";

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All Project">;
  location: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
}

const PROJECT_FILTERS: ProjectCategory[] = [
  "All Project",
  "Installation",
  "Cooking Equipment",
  "Stainless Steel",
];

const PROJECTS: ProjectItem[] = [
  {
    id: "bumn",
    title: "BUMN",
    category: "Installation",
    location: "Jakarta Barat, Cigombong",
    year: "2023 - 2024",
    description:
      "Full commercial kitchen installation with certified technicians, safety checks, and ready-to-use setup.",
    image: "/images/home/project-bumn-installation.png",
    imageAlt: "Technician installing commercial kitchen equipment",
  },
  {
    id: "hotel-all-seasen",
    title: "Hotel All Seasen",
    category: "Cooking Equipment",
    location: "Jakarta Barat, Cigombong",
    year: "2023 - 2024",
    description:
      "Cooking equipment supply for a hotel kitchen, planned around capacity and daily service flow.",
    image: "/images/home/project-hotel-kitchen.png",
    imageAlt:
      "Completed professional hotel kitchen with stainless steel cooking line",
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
      "Cooking line configuration for high-volume service, including exhaust hood coordination.",
    image: "/images/home/about-kitchen-products.png",
    imageAlt: "Commercial stainless steel kitchen product line",
  },
  {
    id: "precision-setup",
    title: "Precision Setup",
    category: "Installation",
    location: "Jakarta Selatan",
    year: "2024",
    description:
      "Equipment installation and commissioning with testing before handover.",
    image: "/images/services/service-installation-technician.png",
    imageAlt: "Technician holding installation fittings in professional kitchen",
  },
  {
    id: "equipment-care",
    title: "Equipment Care",
    category: "Stainless Steel",
    location: "Bekasi",
    year: "2025",
    description:
      "Maintenance program keeping stainless steel equipment safe and reliable.",
    image: "/images/home/services-maintenance.png",
    imageAlt: "Technician maintaining professional kitchen equipment",
  },
];

export default function ProjectGallerySection() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategory>("All Project");
  const [expanded, setExpanded] = useState(false);

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All Project"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  const visibleProjects = expanded
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  const selectFilter = (filter: ProjectCategory) => {
    setActiveFilter(filter);
    setExpanded(false);
  };

  return (
    <section
      aria-labelledby="projects-gallery-heading"
      className="w-full bg-white py-14 sm:py-20 lg:py-0"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px] lg:pt-[84px] lg:pb-[90px]">
        <header className="mx-auto flex max-w-[730px] flex-col items-center text-center">
          <div className="flex items-center gap-[12px]">
            <Image
              src="/images/home/why-choose-eyebrow-line.svg"
              alt=""
              width={31}
              height={2}
              aria-hidden="true"
              className="h-[2px] w-[31px]"
            />
            <span className="font-inter text-base font-semibold leading-normal text-[#537895] sm:text-[20px]">
              Recent Projects
            </span>
          </div>
          <h2
            id="projects-gallery-heading"
            className="mt-[2px] font-poppins text-[32px] font-bold leading-[1.25] sm:text-[40px] lg:text-[48px] lg:leading-[66px]"
          >
            <span className="text-[#537895]">Built for the Way </span>
            <span className="text-[#f4a261]">You Work</span>
          </h2>
          <p className="mt-3 max-w-[590px] font-poppins text-[15px] leading-[25px] text-[#6c757d] sm:text-[16px]">
            Explore our commercial kitchen installations, custom stainless steel
            workstations, and dependable cooking equipment projects.
          </p>
        </header>

        <div
          role="tablist"
          aria-label="Project category filters"
          className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-[44px]"
        >
          {PROJECT_FILTERS.map((filter) => {
            const selected = filter === activeFilter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectFilter(filter)}
                className={`min-h-[45px] cursor-pointer rounded-[22px] border px-5 font-poppins text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4a261] ${
                  selected
                    ? "border-[#537895] bg-[#537895] text-white"
                    : "border-[#dee4ed] bg-white text-[#537895] hover:border-[#537895]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-[52px] lg:grid-cols-2 lg:gap-[32px]">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="group scroll-mt-[120px] overflow-hidden rounded-[24px] border border-[#9ca3af]/25 bg-white transition-shadow hover:shadow-[0_12px_30px_rgba(9,32,63,0.08)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-[14px] border border-white/70 bg-[#09203f]/70 px-[12px] py-[6px] font-poppins text-[12px] font-medium leading-normal text-white backdrop-blur-[2px]">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-col gap-[10px] p-6 sm:p-[24px]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-poppins text-[13px] font-medium text-[#537895]">
                  <span>{project.year}</span>
                  <span aria-hidden="true" className="text-[#f4a261]">
                    /
                  </span>
                  <span>{project.location}</span>
                </div>

                <h3 className="font-poppins text-[22px] font-bold leading-[1.3] text-[#09203f] sm:text-[24px]">
                  {project.title}
                </h3>

                <p className="font-poppins text-[15px] leading-[25px] text-[#6c757d]">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="mt-10 text-center font-poppins text-[16px] text-[#6c757d]">
            No projects in this category yet.
          </p>
        )}

        {filteredProjects.length > 4 && (
          <div className="mt-10 flex justify-center lg:mt-[50px]">
            <button
              type="button"
              onClick={() => setExpanded((current) => !current)}
              className="inline-flex h-[50px] w-[220px] cursor-pointer items-center justify-center rounded-[24px] bg-[#f4a261] px-4 font-montserrat text-[17px] font-semibold text-white transition-colors hover:bg-[#e59250] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
            >
              {expanded ? "Show Less" : "View All Projects"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
