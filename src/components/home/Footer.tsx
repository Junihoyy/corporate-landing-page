"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, type FormEvent, useEffect, useState } from "react";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { newsletterSchema } from "@/lib/validations";

/* ---------- Data (ganti dengan data asli perusahaan) ---------- */

const COMPANY_NAME = "Multikon Erindotama";
const CREDIT_NAME = "Farhan Hariri";
const ADDRESS =
  "Jl. Raya Jatinegara Kaum No.17A, Klender, Pulogadung, Jakarta Timur, DKI Jakarta, Indonesia";
const TELEPHONE = { display: "(021) 2938 - 5106", tel: "+622129385106" };
const MOBILE_NUMBERS = [
  { display: "0813 - 9909 - 6871", tel: "+6281399096871" },
  { display: "0858 - 8573 - 9462", tel: "+6285885739462" },
  { display: "0852 - 2993 - 3042", tel: "+6285229933042" },
];
const EMAIL = "multikonerindotama@gmail.com";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Shop", href: "/shop" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", icon: "/images/home/footer-social-instagram.svg" },
  { label: "Facebook", href: "https://facebook.com", icon: "/images/home/footer-social-facebook.svg" },
  { label: "Twitter", href: "https://twitter.com", icon: "/images/home/footer-social-twitter.svg" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "/images/home/footer-social-linkedin.svg" },
];

type Status = "idle" | "sending" | "success" | "error";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => {
      setCurrentYear(new Date().getFullYear());
    });
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const parsed = newsletterSchema.safeParse({ email, source: "footer" });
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
      setMessage("Thank you. We will contact you shortly.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="w-full bg-[#537895] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Ajakan */}
        <div className="flex flex-col gap-6 border-b border-white/25 py-12 sm:flex-row sm:items-center sm:justify-between lg:py-14">
          <div>
            <h2 className="font-poppins text-[28px] font-bold leading-tight sm:text-[36px]">
              Ready to plan your kitchen?
            </h2>
            <p className="mt-2 max-w-[520px] font-poppins text-[15px] leading-6">
              Talk to our team about equipment, installation, or maintenance.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex h-12 w-fit shrink-0 items-center rounded-full bg-[#f4a261] px-8 font-montserrat text-base font-semibold text-[#16283b] transition-colors duration-200 hover:bg-[#f7b27a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact us
          </Link>
        </div>

        {/* Kolom */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.3fr_1.2fr] lg:gap-12 lg:py-14">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${COMPANY_NAME} home`}>
              <Image
                src="/images/home/footer-logo.svg"
                alt=""
                width={48}
                height={48}
                aria-hidden="true"
                className="size-12 shrink-0"
              />
              <span className="font-poppins text-[22px] font-bold leading-tight">
                {COMPANY_NAME}
              </span>
            </Link>
            <p className="mt-4 max-w-[380px] font-poppins text-[14px] leading-6">
              Quality kitchen equipment, installation, and maintenance for
              restaurants, businesses, and households.
            </p>
            <ul className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full bg-[#09203f]/25 transition-colors duration-200 hover:bg-[#f4a261] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Image src={s.icon} alt="" width={22} height={22} aria-hidden="true" className="size-[22px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-poppins text-lg font-semibold">Navigation</h3>
            <ul className="mt-4 flex flex-col gap-3 font-poppins text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-poppins text-lg font-semibold">Contact</h3>
            <ul className="mt-4 flex flex-col gap-4 font-poppins text-[15px] leading-6">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                <address className="not-italic">{ADDRESS}</address>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 size-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${TELEPHONE.tel}`} className="underline-offset-4 hover:underline">
                  {TELEPHONE.display}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Smartphone className="mt-1 size-4 shrink-0" aria-hidden="true" />
                <ul>
                  {MOBILE_NUMBERS.map((n) => (
                    <li key={n.tel}>
                      <a href={`tel:${n.tel}`} className="underline-offset-4 hover:underline">
                        {n.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className="break-all underline-offset-4 hover:underline">
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-poppins text-lg font-semibold">Get in touch</h3>
            <p className="mt-4 font-poppins text-[14px] leading-6">
              Leave your email and our team will get back to you.
            </p>
            <form onSubmit={handleSubmit} noValidate className="mt-3">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div
                className={`flex h-12 items-center rounded-xl border bg-white pl-4 pr-1.5 focus-within:ring-2 focus-within:ring-[#f4a261] ${
                  status === "error" ? "border-red-400" : "border-transparent"
                }`}
              >
                <input
                  id="footer-email"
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
                  placeholder="Email address"
                  aria-invalid={status === "error"}
                  aria-describedby="footer-email-status"
                  className="min-w-0 flex-1 bg-transparent font-poppins text-[15px] text-[#09203f] placeholder:text-[#6b7280] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  aria-label="Send email address"
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#f4a261] text-[#16283b] transition-colors duration-200 hover:bg-[#f7b27a] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
              <p
                id="footer-email-status"
                role={status === "error" ? "alert" : "status"}
                className={`mt-2 min-h-5 font-poppins text-[13px] font-medium ${
                  status === "error" ? "text-red-100" : "text-white"
                }`}
              >
                {message}
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Baris hak cipta */}
      <div className="bg-[#2f4d68]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-3 px-6 py-5 text-center font-poppins text-[13px] sm:px-12 lg:flex-row lg:px-[70px] lg:text-left">
          <p>
            &copy; <span>{currentYear ?? ""}</span> CV.{" "}
            {COMPANY_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <p className="text-white/80">
              Website design and development by{" "}
              <span className="font-medium text-white">{CREDIT_NAME}</span>
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="grid size-10 place-items-center rounded-full border border-white/40 transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}