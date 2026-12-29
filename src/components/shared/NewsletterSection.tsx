"use client";

import { type FormEvent, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { newsletterSchema } from "@/lib/validations";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

type Status = "idle" | "sending" | "success" | "error";

export default function NewsletterSection() {
  const reduce = useReducedMotion() ?? false;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const parsed = newsletterSchema.safeParse({ email, source: "newsletter" });
    if (!parsed.success) {
      setStatus("error");
      setMessage(parsed.error.issues[0]?.message ?? "Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage("Thank you. You are now subscribed.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[84px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid items-center gap-8 rounded-3xl bg-[#e8eef4] px-6 py-10 sm:px-12 sm:py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:px-[70px] lg:py-[64px]"
        >
          <div>
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-inter text-base font-semibold text-[#4f7390] sm:text-[20px]"
            >
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
              Our Newsletter
            </motion.p>

            <h2
              id="newsletter-heading"
              className="mt-2 font-poppins text-[28px] font-bold leading-[1.2] sm:text-[36px] lg:text-[40px]"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#4f7390]">
                  Join Our Newsletter
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#c25d17]">
                  for Deals &amp; Kitchen Insights
                </motion.span>
              </span>
            </h2>

            <motion.p
              variants={item}
              className="mt-4 max-w-[480px] font-poppins text-[15px] leading-7 text-[#3f4f5d]"
            >
              Product updates, maintenance tips, and special offers from
              Multikon Erindotama, sent straight to your inbox.
            </motion.p>
          </div>

          <motion.form
            variants={item}
            onSubmit={handleSubmit}
            noValidate
            className="w-full"
          >
            <label
              htmlFor="newsletter-email"
              className="font-poppins text-sm font-semibold text-[#09203f]"
            >
              Email address
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setMessage("");
                  }
                }}
                placeholder="name@company.com"
                aria-invalid={status === "error"}
                aria-describedby="newsletter-status"
                className={`h-14 w-full flex-1 rounded-xl border bg-white px-4 font-poppins text-base text-[#09203f] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#4f7390]/30 ${
                  status === "error"
                    ? "border-red-600"
                    : "border-[#898989] focus:border-[#4f7390]"
                }`}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="h-14 shrink-0 rounded-xl bg-[#4f7390] px-8 font-montserrat text-base font-semibold text-white transition-colors duration-200 hover:bg-[#466883] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f7390]"
              >
                {status === "sending" ? "Sending..." : "Subscribe"}
              </button>
            </div>

            <p
              id="newsletter-status"
              role={status === "error" ? "alert" : "status"}
              className={`mt-3 min-h-5 font-poppins text-sm font-medium ${
                status === "error" ? "text-red-700" : "text-[#166534]"
              }`}
            >
              {message}
            </p>
            <p className="font-poppins text-[13px] text-[#3f4f5d]">
              You can unsubscribe at any time.
            </p>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
