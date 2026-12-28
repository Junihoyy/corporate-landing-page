import { NextResponse } from "next/server";
import { Resend } from "resend";
import { newsletterSchema } from "@/lib/validations";

/**
 * Simpan sebagai src/app/api/newsletter/route.ts
 * Memakai environment variable yang sama dengan form kontak
 * (RESEND_API_KEY, CONTACT_TO_EMAIL, MAIL_FROM).
 *
 * Saat ini endpoint ini mengirim email pemberitahuan ke tim Anda berisi alamat
 * yang didaftarkan. Untuk daftar surat yang sebenarnya, sambungkan ke layanan
 * seperti Resend Audiences atau Mailchimp di bagian ini.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json(
      { error: "This form is unavailable right now." },
      { status: 500 },
    );
  }

  const { email, source } = parsed.data;
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.MAIL_FROM ?? "Website <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject:
      source === "footer"
        ? "[Website] Callback request from footer"
        : "[Website] New newsletter subscriber",
    text: `Email: ${email}\nSource: ${source}`,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
