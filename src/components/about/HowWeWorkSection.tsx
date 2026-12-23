"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface WorkStep {
  title: string;
  description: string;
}

const WORK_STEPS: WorkStep[] = [
  {
    title: "Consultation & needs assessment",
    description:
      "We start by understanding your kitchen needs, from capacity and workflow to the type of menu you serve.",
  },
  {
    title: "Equipment supply & installation",
    description:
      "We provide high-quality kitchen equipment and handle the installation to make sure everything is ready to use.",
  },
  {
    title: "Inspection & handover",
    description:
      "Each piece of equipment is inspected before handover, so your kitchen runs smoothly from day one.",
  },
];

export default function HowWeWorkSection() {
  const reduce = useReducedMotion() ?? false;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      };
  const draw: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { scaleX: 0 },
        show: { scaleX: 1, transition: { duration: 1.2, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="how-we-work-heading"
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
            Our Process
          </motion.p>
          <motion.h2
            variants={item}
            id="how-we-work-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            How we deliver kitchen solutions
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-4 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
          >
            Every project follows the same three steps, whatever its size.
          </motion.p>
        </motion.div>

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16"
        >
          {/* Garis penghubung antar langkah, hanya di layar lebar */}
          <div
            aria-hidden="true"
            className="absolute left-6 right-6 top-6 hidden h-px bg-[#537895]/25 md:block"
          >
            <motion.div
              variants={draw}
              className="h-full w-full origin-left bg-[#537895]"
            />
          </div>

          {WORK_STEPS.map((step, index) => (
            <motion.li key={step.title} variants={item} className="relative">
              <span
                aria-hidden="true"
                className="relative z-10 grid size-12 place-items-center rounded-full bg-[#537895] font-poppins text-lg font-semibold text-white ring-8 ring-white"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 font-poppins text-[20px] font-bold leading-snug text-[#09203f] sm:text-[22px]">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 max-w-[340px] font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                {step.description}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
