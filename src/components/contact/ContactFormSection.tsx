"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import ContactForm from "./ContactForm";
import { COMPANY } from "@/data/company";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

const NEXT_STEPS = [
  {
    title: "We review your message",
    description: "Our team reads your request and checks what you need.",
  },
  {
    title: "We get in touch",
    description: "We reply by phone or email to talk through the details.",
  },
  {
    title: "We plan it with you",
    description: "Consultation, quotation, and a timeline for your project.",
  },
];

export default function ContactFormSection() {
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
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full scroll-mt-20 bg-[#f5f5f5] py-16 sm:py-20 lg:py-[96px]"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 sm:px-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14 lg:px-[70px]"
      >
        <div>
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
            Send a Message
          </motion.p>
          <motion.h2
            variants={item}
            id="contact-form-heading"
            className="mt-2 font-poppins text-[30px] font-bold leading-[1.2] text-[#537895] sm:text-[38px] lg:text-[44px]"
          >
            Tell us about your project
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-4 max-w-[560px] font-poppins text-[15px] leading-7 text-[#3f4f5d] sm:text-base sm:leading-8"
          >
            Fill in the form and our team will contact you. Fields marked with
            an asterisk are required.
          </motion.p>

          <motion.div variants={item} className="mt-8">
            <ContactForm />
          </motion.div>
        </div>

        <motion.aside
          variants={item}
          aria-label="What to expect"
          className="self-start rounded-3xl bg-[#537895] p-7 text-white lg:mt-[120px] lg:p-8"
        >
          <h3 className="font-poppins text-[22px] font-bold">What happens next</h3>
          <ol className="mt-5 space-y-5">
            {NEXT_STEPS.map((step, index) => (
              <li key={step.title} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-poppins text-sm font-bold text-[#537895]"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-poppins text-base font-semibold">{step.title}</p>
                  <p className="mt-0.5 font-poppins text-[15px] leading-6 text-white">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 border-t border-white/25 pt-6">
            <p className="font-poppins text-base font-semibold">Planning a project?</p>
            <p className="mt-1 font-poppins text-[15px] leading-6 text-white">
              Mention your kitchen size, the equipment you need, and your
              target timeline. It helps us prepare a better quotation.
            </p>
            <p className="mt-4 font-poppins text-[15px] leading-6 text-white">
              Prefer to talk? Call{" "}
              <a
                href={`tel:${COMPANY.telephone.tel}`}
                className="font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {COMPANY.telephone.display}
              </a>
              .
            </p>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
}
