"use client";

import Image from "next/image";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Headset, MessageCircle, Minus, Plus } from "lucide-react";
import { COMPANY } from "@/data/company";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

const SUPPORT_PHONE = COMPANY.serviceLine;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/** Periksa kembali isi jawaban agar sesuai kebijakan perusahaan yang sebenarnya. */
const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-products",
    question: "What products does Multikon provide?",
    answer:
      "We supply commercial and household kitchen equipment, including stainless steel tables, cabinet sinks, exhaust hoods, and chillers, as well as custom-made furniture.",
  },
  {
    id: "faq-order",
    question: "How do I order products or services from Multikon?",
    answer:
      "You can order through our website or contact our sales team for a consultation and quotation.",
  },
  {
    id: "faq-warranty",
    question: "Is there a warranty for Multikon products and services?",
    answer:
      "Yes. Warranty coverage depends on the product and the type of service. The details are stated in your quotation.",
  },
  {
    id: "faq-clients",
    question: "Is Multikon only for restaurants?",
    answer:
      "No. We also serve hotels, cafes, catering kitchens, offices, and households.",
  },
  {
    id: "faq-delivery",
    question: "Does Multikon serve deliveries outside the city?",
    answer:
      "Yes. Tell us your location and we will arrange delivery and installation.",
  },
];

export default function FaqSection() {
  const reduce = useReducedMotion() ?? false;
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[1].id);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? "" : id));

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = FAQ_ITEMS.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      buttonRefs.current[next]?.focus();
    }
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-[#f5f5f5] py-16 sm:py-20 lg:py-[84px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Judul */}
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
            FAQs
          </motion.p>

          <h2
            id="faq-heading"
            className="mt-2 font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={line} className="block">
                <span className="text-[#537895]">Questions? </span>
                <span className="text-[#d4661a]">Look Here.</span>
              </motion.span>
            </span>
          </h2>

          <motion.p
            variants={item}
            className="mt-4 max-w-[520px] font-poppins text-sm leading-[26px] text-[#5f6b76] sm:text-base sm:leading-7"
          >
            Answers to the questions clients ask us most, from ordering and
            warranty to delivery.
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"
        >
          {/* Akordeon */}
          <ul className="flex flex-col gap-3">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <motion.li key={faq.id} variants={item}>
                  <div
                    className={`rounded-2xl transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#537895] text-white"
                        : "border border-[#d9d9d9] bg-white text-[#537895] hover:border-[#537895]/60"
                    }`}
                  >
                    <h3>
                      <button
                        ref={(el) => {
                          buttonRefs.current[index] = el;
                        }}
                        type="button"
                        id={`${faq.id}-trigger`}
                        aria-expanded={isOpen}
                        aria-controls={`${faq.id}-panel`}
                        onClick={() => toggle(faq.id)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className="flex min-h-[72px] w-full items-center gap-4 rounded-2xl px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4a261]"
                      >
                        <span className="flex-1 font-poppins text-[17px] font-semibold leading-snug sm:text-[19px]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                            isOpen ? "bg-white/15" : "bg-[#537895]/10"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="size-4" />
                          ) : (
                            <Plus className="size-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`${faq.id}-panel`}
                      role="region"
                      aria-labelledby={`${faq.id}-trigger`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5">
                          <div className="mb-3 h-px w-full bg-white/30" />
                          <p className="max-w-[640px] font-poppins text-[15px] leading-7 text-white">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* Kolom bantuan */}
          <motion.div variants={item} className="flex flex-col gap-5">
            <div className="rounded-2xl bg-[#537895] p-8 text-white">
              <span className="grid size-12 place-items-center rounded-full bg-[#f4a261] text-[#16283b]">
                <MessageCircle className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-poppins text-[24px] font-bold leading-snug">
                Have a different question?
              </h3>
              <p className="mt-2 max-w-[340px] font-poppins text-[15px] leading-6 text-white">
                Our team will answer all your questions and respond quickly.
              </p>
              <Link
                href="/#contact"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-[#f4a261] px-7 font-montserrat text-[15px] font-semibold text-[#16283b] transition-colors duration-200 hover:bg-[#f7b27a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact us
              </Link>
            </div>

            <div className="flex items-stretch gap-4">
              <div className="flex flex-1 items-start gap-4 rounded-2xl border border-[#d9d9d9] bg-white p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#537895]/10 text-[#537895]">
                  <Headset className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-poppins text-sm text-[#5f6b76]">
                    Your comfort, our priority
                  </p>
                  <p className="font-poppins text-[24px] font-bold leading-tight text-[#537895]">
                    24/7 Service
                  </p>
                  <a
                    href={`tel:${SUPPORT_PHONE.tel}`}
                    className="mt-1 inline-block font-poppins text-sm font-medium text-[#09203f] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                  >
                    {SUPPORT_PHONE.display}
                  </a>
                </div>
              </div>

              <div className="relative hidden w-[150px] shrink-0 rounded-2xl bg-[#537895] sm:block">
                <Image
                  src="/images/home/faq-support-person.png"
                  alt="Customer service specialist"
                  width={202}
                  height={202}
                  className="pointer-events-none absolute bottom-0 left-1/2 h-[150px] w-[150px] -translate-x-1/2 object-contain"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
