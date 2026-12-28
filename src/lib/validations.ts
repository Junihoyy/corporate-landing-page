import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name."),
  lastName: z.string().trim().min(1, "Please enter your last name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s]{8,20}$/, "Please enter a valid phone number."),
  subject: z.string().trim().min(3, "Please add a short subject."),
  message: z.string().trim().min(10, "Please write at least 10 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;

/** Dipakai oleh form newsletter dan form "Get in Touch" di footer. */
export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  source: z.enum(["newsletter", "footer"]),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;
