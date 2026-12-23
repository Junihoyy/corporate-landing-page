"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
}

/**
 * Kartu ini memakai nama tim atau divisi. Jika perusahaan ingin menampilkan
 * orang (direktur, kepala divisi), ganti `name` dengan nama dan `role` dengan
 * jabatan. Halaman About perusahaan yang kuat biasanya menampilkan pimpinan
 * dengan foto dan jabatan yang jelas.
 */
const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "workshop",
    name: "Workshop Team",
    role: "Stainless steel works",
    description:
      "Cabinet sinks, tables, and custom stainless steel pieces made to fit your kitchen.",
    image: "/images/about/team-member-1.png",
    imageAlt: "Workshop team fabricating stainless steel sinks",
  },
  {
    id: "installation",
    name: "Installation Team",
    role: "Setup and installation",
    description:
      "We install every unit and make sure everything is ready to use.",
    image: "/images/about/team-member-2.png",
    imageAlt: "Technical staff assembling commercial kitchen equipment",
  },
  {
    id: "inspection",
    name: "Quality Inspection",
    role: "Checked before handover",
    description:
      "Each piece of equipment is inspected so your kitchen runs smoothly from day one.",
    image: "/images/about/team-member-3.png",
    imageAlt: "Workshop specialists inspecting stainless steel units",
  },
  {
    id: "care",
    name: "Customer Care",
    role: "Consultation and support",
    description:
      "From your first consultation to your order, our sales team is here to help.",
    image: "/images/about/team-member-3.png",
    imageAlt: "Multikon Erindotama team member at a workstation",
  },
];

export default function TeamSection() {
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
      aria-labelledby="team-heading"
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
            Our Team
          </motion.p>
          <motion.h2
            variants={item}
            id="team-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Meet the people behind the company
          </motion.h2>
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.li key={member.id} variants={item}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9d9d9] bg-white">
                <div className="relative aspect-[295/193] w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 295px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-poppins text-sm font-semibold text-[#c25d17]">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-poppins text-[20px] font-bold leading-snug text-[#537895]">
                    {member.name}
                  </h3>
                  <p className="mt-2 font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                    {member.description}
                  </p>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
