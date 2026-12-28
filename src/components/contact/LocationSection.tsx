"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import OpenStatus from "./OpenStatus";
import { COMPANY, mapsEmbed, mapsLink } from "@/data/company";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

export default function LocationSection() {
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
      aria-labelledby="location-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[96px]"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 sm:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-14 lg:px-[70px]"
      >
        <div>
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Find Us
          </motion.p>
          <motion.h2
            variants={item}
            id="location-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Our location
          </motion.h2>

          <motion.div variants={item} className="mt-8 space-y-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#537895] text-white">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-poppins text-lg font-semibold text-[#09203f]">
                  Address
                </h3>
                <address className="mt-1 max-w-[360px] font-poppins text-[15px] not-italic leading-7 text-[#3f4f5d]">
                  {COMPANY.legalName}
                  <br />
                  {COMPANY.address}
                </address>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#537895] text-white">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-poppins text-lg font-semibold text-[#09203f]">
                    Opening hours
                  </h3>
                  <OpenStatus />
                </div>
                <dl className="mt-1 font-poppins text-[15px] leading-7 text-[#3f4f5d]">
                  {COMPANY.hours.map((h) => (
                    <div key={h.days} className="flex flex-wrap gap-x-4">
                      <dt className="font-medium text-[#09203f]">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-1 font-poppins text-[13px] text-[#5f6b76]">
                  Times are in {COMPANY.timeZoneLabel}.
                </p>
              </div>
            </div>

            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#537895] px-7 font-montserrat text-base font-semibold text-white transition-colors duration-200 hover:bg-[#466883] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
            >
              Get directions
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in Google Maps)</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="min-h-[320px] overflow-hidden rounded-2xl border border-[#d9d9d9] bg-[#f5f5f5] lg:min-h-[460px]"
        >
          <iframe
            src={mapsEmbed}
            title={`Map showing the location of ${COMPANY.brand}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-[320px] border-0 lg:min-h-[460px]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
