"use client";

import Image from "next/image";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { Check, Clock, Mail, MapPin, Phone, Send, Smartphone } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/validations";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

/* ---------- Data kontak (ganti dengan data asli perusahaan) ---------- */

const ADDRESS =
  "Jl. Raya Jatinegara Kaum No.17A, Klender, Pulogadung, Jakarta Timur, DKI Jakarta, Indonesia";
const TELEPHONE = "(021) 2938 - 5106";
const MOBILE_NUMBERS = ["0813 - 9909 - 6871", "0858 - 8573 - 9462", "0852 - 2993 - 3042"];
const EMAIL = "davidnov71@gmail.com";

const HOURS = [
  { days: "Monday - Friday", time: "10.00 - 20.00" },
  { days: "Saturday - Sunday", time: "11.00 - 18.00" },
];
/** Jam buka dalam menit sejak tengah malam (WIB), dipakai untuk status "Open now". */
const SCHEDULE = { weekday: [10 * 60, 20 * 60], weekend: [11 * 60, 18 * 60] };

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", icon: "/images/home/social-instagram.svg" },
  { label: "Facebook", href: "https://facebook.com", icon: "/images/home/social-facebook.svg" },
  { label: "Twitter", href: "https://twitter.com", icon: "/images/home/social-twitter.svg" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "/images/home/social-linkedin.svg" },
];

const SUBJECT_OPTIONS = [
  "Kitchen equipment",
  "Installation",
  "Maintenance",
  "Custom fabrication",
];

/** "0813 - 9909 - 6871" menjadi "+6281399096871" untuk tautan tel: */
function toTel(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("0") ? `+62${digits.slice(1)}` : `+${digits}`;
}

/* ---------- Status buka/tutup berdasarkan waktu Jakarta ---------- */

type OpenState = "open" | "closed" | null;

function getOpenState(): OpenState {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekend = ["Sat", "Sun"].includes(get("weekday"));
  const [open, close] = weekend ? SCHEDULE.weekend : SCHEDULE.weekday;
  const now = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  return now >= open && now < close ? "open" : "closed";
}

function subscribeToClock(callback: () => void) {
  const id = setInterval(callback, 60_000);
  return () => clearInterval(id);
}

/* ---------- Form ---------- */

type FieldName = keyof ContactValues;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const FIELD_ORDER: FieldName[] = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "subject",
  "message",
];

const INITIAL_VALUES: ContactValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const fieldClass = (error?: string) =>
  `w-full rounded-2xl border bg-white px-[18px] font-inter text-base font-medium text-[#09203f] placeholder:text-[#626363] transition-colors focus:outline-none focus:ring-2 focus:ring-[#537895]/30 ${
    error ? "border-red-600" : "border-[#898989] focus:border-[#537895]"
  }`;

interface FieldProps {
  name: FieldName;
  label: string;
  value: string;
  error?: string;
  onChange: (name: FieldName, value: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  multiline?: boolean;
  className?: string;
}

function Field({
  name,
  label,
  value,
  error,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
  multiline = false,
  className = "",
}: FieldProps) {
  const id = `contact-${name}`;
  const shared = {
    id,
    name,
    value,
    placeholder,
    autoComplete,
    "aria-required": true as const,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-inter text-base font-semibold text-[#09203f] sm:text-lg">
        {label} <span aria-hidden="true">*</span>
      </label>
      {multiline ? (
        <textarea
          {...shared}
          onChange={(e) => onChange(name, e.target.value)}
          className={`${fieldClass(error)} h-[160px] resize-none py-4`}
        />
      ) : (
        <input
          {...shared}
          type={type}
          onChange={(e) => onChange(name, e.target.value)}
          className={`${fieldClass(error)} h-14`}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="font-inter text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactSection() {
  const reduce = useReducedMotion() ?? false;
  const openState = useSyncExternalStore(subscribeToClock, getOpenState, () => null);

  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [company, setCompany] = useState(""); // honeypot

  function setField(name: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = FIELD_ORDER.find((f) => next[f]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setErrors({});
    setServerError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, company }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }
      setValues(INITIAL_VALUES);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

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

  return (
    <section
      id="contact"
      aria-labelledby="contact-us-heading"
      className="w-full scroll-mt-20 bg-[#f5f5f5] py-16 sm:py-20 lg:py-[84px]"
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
          className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-8"
        >
          {/* Form */}
          <motion.div variants={item}>
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="done"
                  role="status"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm"
                >
                  <motion.span
                    initial={reduce ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
                    className="grid size-16 place-items-center rounded-full bg-[#537895] text-white"
                  >
                    <Check className="size-8" aria-hidden="true" />
                  </motion.span>
                  <h3 className="mt-6 font-poppins text-2xl font-bold text-[#09203f]">
                    Message sent
                  </h3>
                  <p className="mt-2 max-w-[380px] font-poppins text-[15px] leading-6 text-[#5f6b76]">
                    Thank you for reaching out. Our team will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 font-poppins text-sm font-semibold text-[#537895] underline underline-offset-4 hover:text-[#466883] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895]"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex flex-col"
                >
                  <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    <Field
                      name="firstName"
                      label="First Name"
                      value={values.firstName}
                      error={errors.firstName}
                      onChange={setField}
                      placeholder="Ex. John"
                      autoComplete="given-name"
                    />
                    <Field
                      name="lastName"
                      label="Last Name"
                      value={values.lastName}
                      error={errors.lastName}
                      onChange={setField}
                      placeholder="Ex. Doe"
                      autoComplete="family-name"
                    />
                    <Field
                      name="email"
                      label="Email"
                      type="email"
                      value={values.email}
                      error={errors.email}
                      onChange={setField}
                      placeholder="example@gmail.com"
                      autoComplete="email"
                    />
                    <Field
                      name="phone"
                      label="Phone Number"
                      type="tel"
                      value={values.phone}
                      error={errors.phone}
                      onChange={setField}
                      placeholder="0812 3456 7890"
                      autoComplete="tel"
                    />

                    <div className="flex flex-col gap-3 sm:col-span-2">
                      <p id="contact-subject-options" className="font-inter text-base font-semibold text-[#09203f] sm:text-lg">
                        What do you need help with?
                      </p>
                      <div role="group" aria-labelledby="contact-subject-options" className="flex flex-wrap gap-2">
                        {SUBJECT_OPTIONS.map((option) => {
                          const pressed = values.subject === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={pressed}
                              onClick={() => setField("subject", pressed ? "" : option)}
                              className={`rounded-full border px-4 py-2 font-poppins text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${
                                pressed
                                  ? "border-[#537895] bg-[#537895] text-white"
                                  : "border-[#898989] bg-white text-[#09203f] hover:border-[#537895]"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Field
                      name="subject"
                      label="Subject"
                      value={values.subject}
                      error={errors.subject}
                      onChange={setField}
                      placeholder="What is this about?"
                      className="sm:col-span-2"
                    />
                    <Field
                      name="message"
                      label="Your Message"
                      value={values.message}
                      error={errors.message}
                      onChange={setField}
                      placeholder="Tell us about your kitchen, your timeline, and anything else we should know."
                      multiline
                      className="sm:col-span-2"
                    />
                  </div>

                  {/* Honeypot: tidak terlihat oleh pengguna, hanya diisi oleh bot */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Company
                      <input
                        type="text"
                        name="company"
                        tabIndex={-1}
                        autoComplete="off"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </label>
                  </div>

                  {serverError && (
                    <p role="alert" className="mt-5 font-inter text-sm font-medium text-red-700">
                      {serverError}
                    </p>
                  )}

                  <div className="mt-8">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex h-[55px] min-w-[200px] items-center justify-center gap-2 rounded-full bg-[#f4a261] px-8 font-montserrat text-[17px] font-semibold text-[#16283b] transition-colors hover:bg-[#f7b27a] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
                    >
                      {status === "sending" ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="size-4 animate-spin rounded-full border-2 border-[#16283b]/30 border-t-[#16283b] motion-reduce:animate-none"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="size-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Info kontak */}
          <motion.aside
            variants={item}
            aria-label="Contact details"
            className="divide-y divide-white/20 self-start rounded-3xl bg-[#537895] p-7 text-white lg:p-8"
          >
            <div className="pb-5">
              <h3 className="font-montserrat text-[22px] font-bold">Address</h3>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-start gap-3 font-poppins text-[15px] font-medium leading-6 hover:underline"
              >
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[#f4a261] text-[#16283b]">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                {ADDRESS}
                <span className="sr-only"> (opens in Google Maps)</span>
              </a>
            </div>

            <div className="py-5">
              <h3 className="font-montserrat text-[22px] font-bold">Contact</h3>
              <ul className="mt-3 flex flex-col gap-4 font-poppins text-[15px]">
                <li className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4a261] text-[#16283b]">
                    <Phone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium">Telephone</p>
                    <a href={`tel:${toTel(TELEPHONE)}`} className="text-white/90 hover:underline">
                      {TELEPHONE}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4a261] text-[#16283b]">
                    <Smartphone className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium">Mobile</p>
                    <ul>
                      {MOBILE_NUMBERS.map((n) => (
                        <li key={n}>
                          <a href={`tel:${toTel(n)}`} className="text-white/90 hover:underline">
                            {n}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4a261] text-[#16283b]">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">Email</p>
                    <a href={`mailto:${EMAIL}`} className="break-all text-white/90 hover:underline">
                      {EMAIL}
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
                      className={`size-2 rounded-full ${
                        openState === "open" ? "bg-emerald-300" : "bg-white/50"
                      }`}
                    />
                    {openState === "open" ? "Open now" : "Closed now"}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4a261] text-[#16283b]">
                  <Clock className="size-4" aria-hidden="true" />
                </span>
                <dl className="font-poppins text-[15px]">
                  {HOURS.map((h) => (
                    <div key={h.days} className="flex flex-wrap gap-x-3">
                      <dt className="font-medium">{h.days}</dt>
                      <dd className="text-white/90">{h.time}</dd>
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