"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  Droplets,
  Gauge,
  Headset,
  PencilRuler,
  Plug,
  Ruler,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface InfoItem {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
}

const TIPS: InfoItem[] = [
  {
    title: "Measure your space",
    description:
      "Check the room, the doorways, and the clearance around each unit before you order.",
    icon: Ruler,
  },
  {
    title: "Check your utilities",
    description:
      "Confirm the electricity, gas, and water connections each piece of equipment needs.",
    icon: Plug,
  },
  {
    title: "Match capacity to volume",
    description:
      "Size refrigeration and cooking equipment for your busiest service, not an average day.",
    icon: Gauge,
  },
  {
    title: "Plan for cleaning",
    description:
      "Food-grade stainless steel and reachable surfaces make daily cleaning faster.",
    icon: Droplets,
  },
];

/** Sesuaikan dengan kebijakan perusahaan yang sebenarnya. */
const ASSURANCES: InfoItem[] = [
  {
    title: "Delivery and installation",
    description: "Tell us your location and we arrange both.",
    icon: Truck,
    href: "/services#delivery",
  },
  {
    title: "Warranty",
    description: "Coverage depends on the product and is stated in your quotation.",
    icon: ShieldCheck,
    href: "/services#warranty",
  },
  {
    title: "24/7 service line",
    description: "Support from our team when you need it.",
    icon: Headset,
    href: "/services#maintenance",
  },
  {
    title: "Custom sizes",
    description: "Need a different size? We fabricate to measure.",
    icon: PencilRuler,
    href: "/services#fabrication",
  },
];

export default function ShopGuide() {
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
    <>
      <section
        aria-labelledby="buying-guide-heading"
        className="w-full bg-[#f5f5f5] py-16 sm:py-20 lg:py-[96px]"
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
              Buying Guide
            </motion.p>
            <motion.h2
              variants={item}
              id="buying-guide-heading"
              className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
            >
              How to choose the right equipment
            </motion.h2>
            <motion.p
              variants={item}
              className="mt-4 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
            >
              Four things to check before you order. Not sure? Our team will
              help you work it out.{" "}
              <Link
                href="/#contact"
                className="font-semibold text-[#537895] underline underline-offset-4 hover:text-[#466883] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
              >
                Talk to us
              </Link>
              .
            </motion.p>
          </motion.div>

          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
          >
            {TIPS.map(({ title, description, icon: Icon }) => (
              <motion.li
                key={title}
                variants={item}
                className="rounded-2xl border border-[#d9d9d9] bg-white p-6"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-[#537895]/10 text-[#537895]">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-poppins text-lg font-semibold text-[#09203f]">
                  {title}
                </h3>
                <p className="mt-1 font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                  {description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section
        aria-labelledby="order-assurance-heading"
        className="w-full bg-white py-14 sm:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
          <h2
            id="order-assurance-heading"
            className="font-poppins text-[22px] font-bold text-[#09203f] sm:text-[26px]"
          >
            With every order
          </h2>
          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ASSURANCES.map(({ title, description, icon: Icon, href }) => (
              <motion.li key={title} variants={item} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#537895] text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-poppins text-base font-semibold text-[#09203f]">
                    {href ? (
                      <Link
                        href={href}
                        className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                      >
                        {title}
                      </Link>
                    ) : (
                      title
                    )}
                  </h3>
                  <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </>
  );
}
