"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  ArrowRight,
  PackageCheck,
  Ruler,
  Settings,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

/** Sudut kiri atas foto dipotong miring. */
const IMAGE_CHAMFER =
  "polygon(44px 0, 100% 0, 100% 100%, 0 100%, 0 44px)";

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
}

const SERVICES: ServiceCard[] = [
  {
    id: "installation",
    title: "Installation & Setup",
    description:
      "Our technicians install, level, and connect every unit, then test it before handover.",
    image: "/images/home/services-installation-1.png",
    imageAlt: "Kitchen technician standing in a commercial workshop",
    icon: Wrench,
  },
  {
    id: "procurement",
    title: "Kitchen Equipment Procurement",
    description:
      "We source quality stainless steel equipment that fits your menu, your space, and your budget.",
    image: "/images/home/services-procurement.png",
    imageAlt: "Technician inspecting stainless steel kitchen equipment",
    icon: PackageCheck,
  },
  {
    id: "maintenance",
    title: "Service & Maintenance",
    description:
      "Scheduled maintenance and fast repairs keep your equipment performing at its best.",
    image: "/images/home/services-maintenance.png",
    imageAlt: "Technician performing kitchen equipment maintenance",
    icon: Settings,
  },
  {
    id: "fabrication",
    title: "Custom Fabrication",
    description:
      "Counters, sinks, and shelving made to measure for your kitchen layout.",
    image: "/images/home/services-installation-2.png",
    imageAlt: "Technician setting up a commercial stainless steel kitchen station",
    icon: Ruler,
  },
];

export default function OurServices() {
  const reduce = useReducedMotion() ?? false;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const line: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { y: "110%" },
        show: { y: 0, transition: { duration: 0.8, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="our-services-heading"
      className="w-full bg-[#f3f3f3] py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Judul section */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto flex max-w-[680px] flex-col items-center text-center"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-[10px] font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#f4a261]" />
            Our Services
          </motion.p>

          <h2
            id="our-services-heading"
            className="mt-2 font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block text-[#dd6f1f]">
                Professional quality,
              </motion.span>
            </span>
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block text-[#537895]">
                service you can trust
              </motion.span>
            </span>
          </h2>

          <motion.p
            variants={item}
            className="mt-4 max-w-[520px] font-poppins text-sm leading-[26px] text-[#5f6b76] sm:text-base sm:leading-7"
          >
            From the first quote to long-term maintenance, one team looks after
            your kitchen.
          </motion.p>
        </motion.div>

        {/* Kartu layanan */}
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-12 grid grid-cols-1 gap-x-[33px] gap-y-10 sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.li
                key={service.id}
                variants={item}
                className="mx-auto w-full max-w-[340px] sm:max-w-none"
              >
                <Link
                  href={`/services#${service.id}`}
                  className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                >
                  <div className="relative flex h-full min-h-[440px] flex-col transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                    {/* Badan kartu putih, dimulai 20px di bawah atas */}
                    <div className="absolute inset-x-0 bottom-0 top-5 rounded-b-[22px] rounded-tr-[22px] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition-shadow duration-300 group-hover:shadow-[0_18px_36px_rgba(15,23,42,0.12)]" />

                    {/* Foto dengan sudut miring */}
                    <div
                      className="relative z-10 h-[200px] w-full overflow-hidden"
                      style={{ clipPath: IMAGE_CHAMFER }}
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                      />
                    </div>

                    {/* Lencana ikon yang menumpuk foto dan kartu */}
                    <div
                      aria-hidden="true"
                      className="absolute left-5 top-[164px] z-20 grid size-[72px] place-items-center rounded-full bg-[#537895] text-white ring-[5px] ring-white transition-colors duration-300 group-hover:bg-[#f4a261] group-hover:text-[#16283b]"
                    >
                      <Icon className="size-8 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" />
                    </div>

                    {/* Teks */}
                    <div className="relative z-10 flex flex-1 flex-col px-[22px] pb-6 pt-[56px]">
                      <h3 className="font-poppins text-[22px] font-bold leading-[1.3] text-[#537895]">
                        {service.title}
                      </h3>
                      <p className="mt-2 font-poppins text-[14px] leading-6 text-[#5f6b76]">
                        {service.description}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-poppins text-sm font-semibold text-[#b45a1b]">
                        Learn more
                        <ArrowRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* CTA bawah */}
        <div className="mt-12 flex justify-center lg:mt-14">
          <ArrowLink href="/services">View All Services</ArrowLink>
        </div>
      </div>
    </section>
  );
}
