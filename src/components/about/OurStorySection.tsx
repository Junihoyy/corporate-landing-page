"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface StoryItem {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  linkLabel: string;
}

/**
 * Empat hal yang membentuk perusahaan. Ini sengaja bukan timeline: tahun dan
 * peristiwa sejarah harus berasal dari data asli perusahaan. Jika Anda punya
 * tahun penting (berdiri, proyek besar pertama, dan sebagainya), kirimkan dan
 * bagian ini bisa diubah menjadi linimasa yang sebenarnya.
 */
const STORY_ITEMS: StoryItem[] = [
  {
    id: "equipment",
    label: "Equipment",
    title: "Kitchen equipment, built for work",
    description:
      "We supply commercial and household kitchen equipment, from stainless steel tables and cabinet sinks to exhaust hoods and chillers.",
    image: "/images/about/story-milestone-1.png",
    imageAlt: "Technician holding stainless steel kitchen fittings in the workshop",
    href: "/shop",
    linkLabel: "Browse products",
  },
  {
    id: "custom",
    label: "Custom work",
    title: "Custom furniture, made to fit",
    description:
      "Beyond standard equipment, we build custom furniture and kitchens shaped around your space and your workflow.",
    image: "/images/about/story-milestone-2.png",
    imageAlt: "Technician inspecting stainless steel kitchen equipment components",
    href: "/services#fabrication",
    linkLabel: "Custom fabrication",
  },
  {
    id: "delivery",
    label: "Delivery",
    title: "Delivered and installed on site",
    description:
      "Tell us your location and we will arrange delivery and installation for your project.",
    image: "/images/about/story-milestone-1.png",
    imageAlt: "Multikon Erindotama specialist assembling commercial hardware",
    href: "/#contact",
    linkLabel: "Ask about delivery",
  },
  {
    id: "inspection",
    label: "Quality",
    title: "Inspected before handover",
    description:
      "Each piece of equipment is checked before it is handed over, so your kitchen runs smoothly from day one.",
    image: "/images/about/story-milestone-2.png",
    imageAlt: "Quality inspection of stainless steel kitchen parts",
    href: "/services#installation",
    linkLabel: "Installation and setup",
  },
];

export default function OurStorySection() {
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
      aria-labelledby="our-story-heading"
      className="w-full bg-[#f5f5f5] py-16 sm:py-20 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="max-w-[640px]"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Our Story
          </motion.p>
          <motion.h2
            variants={item}
            id="our-story-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            What defines us
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-4 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
          >
            From equipment and custom work to delivery and inspection, this is
            what we bring to every kitchen.
          </motion.p>
        </motion.div>

        <ul className="mt-12 flex flex-col gap-14 lg:mt-16 lg:gap-20">
          {STORY_ITEMS.map((story, index) => {
            const reversed = index % 2 === 1;
            return (
              <motion.li
                key={story.id}
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <motion.div
                  variants={item}
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className={`object-cover ${reversed ? "-scale-x-100" : ""}`}
                  />
                </motion.div>

                <div className="max-w-[520px]">
                  <motion.p
                    variants={item}
                    className="font-poppins text-sm font-semibold text-[#c25d17]"
                  >
                    {story.label}
                  </motion.p>
                  <motion.h3
                    variants={item}
                    className="mt-2 font-poppins text-[24px] font-bold leading-snug text-[#09203f] sm:text-[30px]"
                  >
                    {story.title}
                  </motion.h3>
                  <motion.p
                    variants={item}
                    className="mt-3 font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
                  >
                    {story.description}
                  </motion.p>
                  <motion.div variants={item}>
                    <Link
                      href={story.href}
                      className="group mt-5 inline-flex items-center gap-2 font-poppins text-[15px] font-semibold text-[#537895] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                    >
                      {story.linkLabel}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </Link>
                  </motion.div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
