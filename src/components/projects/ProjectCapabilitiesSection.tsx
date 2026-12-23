"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ClipboardList, Headset, Wrench, type LucideIcon } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
}

const CAPABILITIES: Capability[] = [
  {
    title: "Project consultation",
    description:
      "We plan the layout, equipment capacity, and kitchen workflow around your operation.",
    icon: ClipboardList,
  },
  {
    title: "Installation and testing",
    description:
      "Our technicians set up and test every unit before handover.",
    icon: Wrench,
  },
  {
    title: "Ongoing support",
    description:
      "Maintenance and a responsive service line keep your kitchen ready every day.",
    icon: Headset,
  },
];

export default function ProjectCapabilitiesSection() {
  const reduce = useReducedMotion() ?? false;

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

  return (
    <section
      aria-labelledby="project-capabilities-heading"
      className="w-full bg-[#f5f5f5] py-16 sm:py-20 lg:py-[96px]"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 sm:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 lg:px-[70px]"
      >
        <div>
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Start Your Project
          </motion.p>
          <motion.h2
            variants={item}
            id="project-capabilities-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Planning a kitchen project?
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-4 max-w-[480px] font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
          >
            Share your plans with our team. We turn your requirements into a
            kitchen that is practical, safe, and built to last.
          </motion.p>
          <motion.div variants={item} className="mt-8">
            <ArrowLink href="/#contact">Contact us</ArrowLink>
          </motion.div>
        </div>

        <ul className="divide-y divide-white/25 rounded-2xl bg-[#537895] px-6 py-2 text-white sm:px-8">
          {CAPABILITIES.map(({ title, description, icon: Icon }) => (
            <motion.li
              key={title}
              variants={item}
              className="flex items-start gap-5 py-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/15">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-poppins text-[20px] font-bold leading-snug sm:text-[22px]">
                  {title}
                </h3>
                <p className="mt-1 font-poppins text-[15px] leading-7 text-white">
                  {description}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
