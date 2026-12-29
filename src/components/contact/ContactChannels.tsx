"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Headset, Mail, MessageCircle, Phone } from "lucide-react";
import { COMPANY, whatsappLink } from "@/data/company";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

const linkClass =
  "font-poppins text-[15px] font-semibold text-[#4f7390] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f7390]";

export default function ContactChannels() {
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

  const cardClass =
    "flex h-full flex-col rounded-2xl border border-[#d9d9d9] bg-white p-6";
  const iconClass =
    "grid size-12 place-items-center rounded-xl bg-[#4f7390] text-white";

  return (
    <section
      aria-labelledby="contact-channels-heading"
      className="w-full bg-white py-14 sm:py-16 lg:py-[72px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        <h2 id="contact-channels-heading" className="sr-only">
          Ways to reach us
        </h2>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.li variants={item}>
            <div className={cardClass}>
              <span className={iconClass}>
                <Phone className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-poppins text-lg font-semibold text-[#09203f]">
                Sales and enquiries
              </h3>
              <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
                Speak with our sales team during opening hours.
              </p>
              <div className="mt-4 flex flex-col gap-1">
                <a href={`tel:${COMPANY.telephone.tel}`} className={linkClass}>
                  {COMPANY.telephone.display}
                </a>
                {COMPANY.mobiles.map((n) => (
                  <a key={n.tel} href={`tel:${n.tel}`} className={`${linkClass} font-medium`}>
                    {n.display}
                  </a>
                ))}
              </div>
            </div>
          </motion.li>

          <motion.li variants={item}>
            <div className={cardClass}>
              <span className={iconClass}>
                <MessageCircle className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-poppins text-lg font-semibold text-[#09203f]">
                WhatsApp
              </h3>
              <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
                Send a quick message, with photos of your space if you like.
              </p>
              <a
                href={whatsappLink(
                  `Hello ${COMPANY.brand}, I would like to ask about your kitchen equipment.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} mt-auto pt-4`}
              >
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </motion.li>

          <motion.li variants={item}>
            <div className={cardClass}>
              <span className={iconClass}>
                <Mail className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-poppins text-lg font-semibold text-[#09203f]">
                Email
              </h3>
              <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
                For quotations and project details.
              </p>
              <a
                href={`mailto:${COMPANY.email}`}
                className={`${linkClass} mt-auto break-all pt-4`}
              >
                {COMPANY.email}
              </a>
            </div>
          </motion.li>

          <motion.li variants={item}>
            <div className={cardClass}>
              <span className={iconClass}>
                <Headset className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-poppins text-lg font-semibold text-[#09203f]">
                24/7 service line
              </h3>
              <p className="mt-1 font-poppins text-sm leading-6 text-[#5f6b76]">
                For customers who need help with installed equipment.
              </p>
              <a
                href={`tel:${COMPANY.serviceLine.tel}`}
                className={`${linkClass} mt-auto pt-4`}
              >
                {COMPANY.serviceLine.display}
              </a>
            </div>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
