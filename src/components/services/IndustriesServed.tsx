"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  Building2,
  Coffee,
  CookingPot,
  Hotel,
  House,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface Industry {
  name: string;
  description: string;
  icon: LucideIcon;
}

/** Daftar ini selaras dengan jawaban FAQ tentang jenis klien. Sesuaikan jika berbeda. */
const INDUSTRIES: Industry[] = [
  {
    name: "Restaurants",
    description: "Equipment and installation for busy commercial kitchens.",
    icon: UtensilsCrossed,
  },
  {
    name: "Hotels",
    description: "Kitchens that serve guests every day, set up to run smoothly.",
    icon: Hotel,
  },
  {
    name: "Cafes",
    description: "Efficient setups planned for compact spaces.",
    icon: Coffee,
  },
  {
    name: "Catering kitchens",
    description: "Equipment planned around volume and workflow.",
    icon: CookingPot,
  },
  {
    name: "Offices",
    description: "Pantries and staff kitchens, supplied and installed.",
    icon: Building2,
  },
  {
    name: "Households",
    description: "Household kitchens and custom furniture made to fit.",
    icon: House,
  },
];

export default function IndustriesServed() {
  const reduce = useReducedMotion() ?? false;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="industries-heading"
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
            Who We Serve
          </motion.p>
          <motion.h2
            variants={item}
            id="industries-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Equipment and service for every kind of kitchen
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-4 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
          >
            We work with businesses and households alike, from a single cafe
            counter to a full commercial kitchen.
          </motion.p>
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3"
        >
          {INDUSTRIES.map(({ name, description, icon: Icon }) => (
            <motion.li
              key={name}
              variants={item}
              className="flex items-start gap-4 rounded-2xl border border-[#d9d9d9] bg-white p-6 transition-colors duration-200 hover:border-[#537895]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#537895]/10 text-[#537895]">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-poppins text-lg font-semibold text-[#09203f]">
                  {name}
                </h3>
                <p className="mt-1 font-poppins text-[15px] leading-6 text-[#3f4f5d]">
                  {description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
