"use client";

import { type FormEvent, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Send } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/validations";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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

const SUBJECT_OPTIONS = [
  "Kitchen equipment",
  "Installation",
  "Maintenance",
  "Custom fabrication",
];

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
  const id = `contact-form-${name}`;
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

export default function ContactForm() {
  const reduce = useReducedMotion() ?? false;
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
      if (first) document.getElementById(`contact-form-${first}`)?.focus();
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

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="done"
          role="status"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-[#d9d9d9] bg-white p-10 text-center"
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
              <p id="contact-form-topics" className="font-inter text-base font-semibold text-[#09203f] sm:text-lg">
                What do you need help with?
              </p>
              <div role="group" aria-labelledby="contact-form-topics" className="flex flex-wrap gap-2">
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
  );
}
