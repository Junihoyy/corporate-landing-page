import { COMPANY, SCHEDULE, SITE_URL } from "@/data/company";

const hhmm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** Data terstruktur agar mesin pencari memahami nama, alamat, dan jam buka perusahaan. */
export default function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.legalName,
    url: SITE_URL,
    telephone: COMPANY.telephone.tel,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.addressParts.street,
      addressLocality: COMPANY.addressParts.locality,
      addressRegion: COMPANY.addressParts.region,
      addressCountry: COMPANY.addressParts.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: hhmm(SCHEDULE.weekday[0]),
        closes: hhmm(SCHEDULE.weekday[1]),
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: hhmm(SCHEDULE.weekend[0]),
        closes: hhmm(SCHEDULE.weekend[1]),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
