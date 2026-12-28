import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations";

/**
 * Simpan sebagai src/app/api/contact/route.ts
 *
 * Environment variable (.env.local):
 *   RESEND_API_KEY=...
 *   CONTACT_TO_EMAIL=alamat-email-penerima@contoh.com
 *   MAIL_FROM="Website <no-reply@domain-anda.com>"   (opsional)
 *
 * Tanpa MAIL_FROM, pengirim memakai onboarding@resend.dev. Dalam mode itu Resend
 * hanya mengizinkan pengiriman ke email akun Resend Anda sendiri. Untuk kirim ke
 * alamat lain, verifikasi domain Anda di Resend lalu isi MAIL_FROM.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  // Honeypot: kolom tersembunyi yang hanya diisi bot. Pura-pura sukses.
  if (
    body &&
    typeof body === "object" &&
    typeof body.company === "string" &&
    body.company.trim() !== ""
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json(
      { error: "Messages cannot be sent right now. Please call us instead." },
      { status: 500 },
    );
  }

  const v = parsed.data;
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.MAIL_FROM ?? "Website <onboarding@resend.dev>",
    to,
    replyTo: v.email,
    subject: `[Website] ${v.subject}`.replace(/[\r\n]+/g, " "),
    text: [
      `Name: ${v.firstName} ${v.lastName}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      "",
      v.message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
