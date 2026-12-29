/**
 * Satu sumber data kontak perusahaan. Ganti dengan data asli di sini saja.
 * Section lain (Footer, ContactSection, FAQ, Shop) masih punya salinan sendiri
 * dan sebaiknya nanti memakai file ini agar nomor dan email tidak berbeda.
 */
export const COMPANY = {
  legalName: "CV. Multikon Erindotama",
  brand: "Multikon Erindotama",
  address:
    "Jl. Raya Jatinegara Kaum No.17A, Klender, Pulogadung, Jakarta Timur, DKI Jakarta, Indonesia",
  /** Dipakai untuk data terstruktur (SEO). Samakan dengan alamat di atas. */
  addressParts: {
    street: "Jl. Raya Jatinegara Kaum No.17A, Klender, Pulogadung",
    locality: "Jakarta Timur",
    region: "DKI Jakarta",
    country: "ID",
  },
  telephone: { display: "(021) 2938 - 5106", tel: "+622129385106" },
  mobiles: [
    { display: "0813 - 9909 - 6871", tel: "+6281399096871" },
    { display: "0858 - 8573 - 9462", tel: "+6285885739462" },
    { display: "0852 - 2993 - 3042", tel: "+6285229933042" },
  ],
  serviceLine: { display: "(021) 4788 - 2634", tel: "+622147882634" },
  /** Nomor WhatsApp dalam format internasional tanpa tanda plus. */
  whatsapp: "6281399096871",
  email: "multikonerindotama@gmail.com",
  hours: [
    { days: "Monday - Friday", time: "10.00 - 20.00" },
    { days: "Saturday - Sunday", time: "11.00 - 18.00" },
  ],
  timeZoneLabel: "WIB (Jakarta time)",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.address,
)}`;

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  COMPANY.address,
)}&z=16&output=embed`;

/* ---------- Status buka atau tutup berdasarkan waktu Jakarta ---------- */

/** Jam buka dalam menit sejak tengah malam. Samakan dengan COMPANY.hours. */
export const SCHEDULE = { weekday: [10 * 60, 20 * 60], weekend: [11 * 60, 18 * 60] };

export type OpenState = "open" | "closed" | null;

export function getOpenState(): OpenState {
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

export function subscribeToClock(callback: () => void) {
  const id = setInterval(callback, 60_000);
  return () => clearInterval(id);
}

/** Alamat dasar situs. Isi NEXT_PUBLIC_SITE_URL di .env.local dan di pengaturan hosting. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
