"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

/**
 * Fakta singkat perusahaan. Semua nilai di bawah berasal dari layanan yang sudah
 * tertulis di website. Tambahkan angka asli bila ada, misalnya tahun berdiri,
 * jumlah proyek selesai, atau jumlah klien, karena angka yang bisa diverifikasi
 * adalah bukti paling kuat di halaman About perusahaan.
 */
const FACTS = [
  { value: "24/7", label: "Service support" },
  { value: "3 steps", label: "From consultation to handover" },
  { value: "Food-grade", label: "Stainless steel construction" },
  { value: "Custom", label: "Built to your space and workflow" },
];

const VALUES = [
  {
    title: "Client first",
    description:
      "Every project starts with your menu, your workflow, and your budget.",
  },
  {
    title: "Built to last",
    description:
      "Premium, food-grade stainless steel that stands up to daily commercial use.",
  },
  {
    title: "Made to fit",
    description:
      "Standard equipment or custom fabrication, planned around your space.",
  },
  {
    title: "Support that stays",
    description:
      "Installation, service, and maintenance from the team that supplied your equipment.",
  },
];

export default function CompanyOverview() {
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
  const line: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { y: "110%" },
        show: { y: 0, transition: { duration: 0.8, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="overview-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Pernyataan perusahaan dan foto */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
            >
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
              Who We Are
            </motion.p>

            <h2
              id="overview-heading"
              className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block">
                  A kitchen partner from
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#c25d17]">
                  first plan to long-term service
                </motion.span>
              </span>
            </h2>

            <motion.div
              variants={item}
              className="mt-6 max-w-[560px] space-y-4 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
            >
              <p>
                CV. Multikon Erindotama supplies quality kitchen equipment and
                backs it with installation, service, and maintenance, so your
                kitchen keeps working the way it should.
              </p>
              <p>
                Our team also builds custom stainless steel and furniture
                pieces, planned around your space and the way your team works.
              </p>
            </motion.div>

            <motion.div variants={item} className="mt-8">
              <ArrowLink href="/services">Our services</ArrowLink>
            </motion.div>
          </div>

          <motion.div
            variants={item}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"
          >
            <Image
              src="/images/home/about-team.png"
              alt="Multikon Erindotama technical team in safety gear on site"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Fakta singkat */}
        <motion.dl
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[#d9d9d9] pt-10 lg:mt-16 lg:grid-cols-4"
        >
          {FACTS.map((fact) => (
            <motion.div key={fact.label} variants={item}>
              <dt className="font-poppins text-[26px] font-bold leading-tight text-[#537895] sm:text-[34px]">
                {fact.value}
              </dt>
              <dd className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
                {fact.label}
              </dd>
            </motion.div>
          ))}
        </motion.dl>

        {/* Prinsip kerja */}
        <div className="mt-16 lg:mt-20">
          <h3 className="font-poppins text-[24px] font-bold text-[#09203f] sm:text-[28px]">
            What guides our work
          </h3>
          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {VALUES.map((value) => (
              <motion.li
                key={value.title}
                variants={item}
                className="border-t-2 border-[#537895] pt-5"
              >
                <h4 className="font-poppins text-lg font-semibold text-[#537895]">
                  {value.title}
                </h4>
                <p className="mt-2 font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                  {value.description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
