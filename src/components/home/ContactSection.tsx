"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { COMPANY, getOpenState, mapsLink, subscribeToClock } from "@/data/company";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", icon: "/images/home/social-instagram.svg" },
  { label: "Facebook", href: "https://facebook.com", icon: "/images/home/social-facebook.svg" },
  { label: "Twitter", href: "https://twitter.com", icon: "/images/home/social-twitter.svg" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "/images/home/social-linkedin.svg" },
];

export default function ContactSection() {
  const reduce = useReducedMotion() ?? false;
  const openState = useSyncExternalStore(subscribeToClock, getOpenState, () => null);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const line: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { y: "110%" },
        show: { y: 0, transition: { duration: 0.8, ease: EASE } },
      };

  const iconBubble =
    "grid size-8 shrink-0 place-items-center rounded-full bg-[#f4a261] text-[#16283b]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-us-heading"
      className="w-full scroll-mt-20 bg-[#f5f5f5] py-16 sm:py-20 lg:py-[84px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto flex max-w-[680px] flex-col items-center text-center"
        >
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Contact Us
          </motion.p>

          <h2
            id="contact-us-heading"
            className="mt-2 font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block text-[#537895]">
                Have a Project Idea?
              </motion.span>
            </span>
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block text-[#dd6f1f]">
                Let&apos;s Talk!
              </motion.span>
            </span>
          </h2>

          <motion.p
            variants={item}
            className="mt-4 max-w-[520px] font-poppins text-sm leading-[26px] text-[#5f6b76] sm:text-base sm:leading-7"
          >
            Tell us what you need and our team will get back to you.
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
        >
          <motion.div variants={item}>
            <ContactForm />
          </motion.div>

          <motion.aside
            variants={item}
            aria-label="Contact details"
            className="divide-y divide-white/20 self-start rounded-3xl bg-[#537895] p-7 text-white lg:p-8"
          >
            <div className="pb-5">
              <h3 className="font-montserrat text-[22px] font-bold">Address</h3>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-start gap-3 font-poppins text-[15px] font-medium leading-6 hover:underline"
              >
                <span className={`${iconBubble} mt-0.5`}>
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                {COMPANY.address}
                <span className="sr-only"> (opens in Google Maps)</span>
              </a>
            </div>

            <div className="py-5">
              <h3 className="font-montserrat text-[22px] font-bold">Contact</h3>
              <ul className="mt-3 flex flex-col gap-4 font-poppins text-[15px]">
                <li className="flex items-start gap-3">
                  <span className={iconBubble}>
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium">Telephone</p>
                    <a href={`tel:${COMPANY.telephone.tel}`} className="hover:underline">
                      {COMPANY.telephone.display}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className={iconBubble}>
                    <Smartphone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium">Mobile</p>
                    <ul>
                      {COMPANY.mobiles.map((n) => (
                        <li key={n.tel}>
                          <a href={`tel:${n.tel}`} className="hover:underline">
                            {n.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className={iconBubble}>
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">Email</p>
                    <a href={`mailto:${COMPANY.email}`} className="break-all hover:underline">
                      {COMPANY.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-montserrat text-[22px] font-bold">Open Time</h3>
                {openState && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-poppins text-xs font-semibold">
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${openState === "open" ? "bg-emerald-300" : "bg-white/50"}`}
                    />
                    {openState === "open" ? "Open now" : "Closed now"}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span className={iconBubble}>
                  <Clock className="size-4" aria-hidden="true" />
                </span>
                <dl className="font-poppins text-[15px]">
                  {COMPANY.hours.map((h) => (
                    <div key={h.days} className="flex flex-wrap gap-x-3">
                      <dt className="font-medium">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="pt-5">
              <h3 className="font-montserrat text-[22px] font-bold">Stay Connected</h3>
              <ul className="mt-3 flex items-center gap-4">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-12 place-items-center rounded-full bg-[#f4a261] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                    >
                      <Image src={s.icon} alt="" width={24} height={24} aria-hidden="true" className="size-6" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
