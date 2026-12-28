import { COMPANY } from "@/data/company";

export type ServiceIconName =
  | "consultation"
  | "equipment"
  | "custom"
  | "installation"
  | "inspection"
  | "delivery"
  | "support"
  | "warranty";

export interface ServiceDetailItem {
  /** Dipakai sebagai anchor, mis. /services#installation. Jangan diubah sembarangan. */
  id: string;
  title: string;
  /** Judul pendek untuk navigasi di sisi halaman. */
  shortTitle: string;
  iconName: ServiceIconName;
  description: string;
  bullets: string[];
  /**
   * Opsional. Isi dengan foto yang berbeda untuk tiap layanan,
   * mis. "/images/services/installation.png". Tanpa foto, kartu tampil
   * sebagai teks saja. Jangan memakai satu foto yang sama untuk semua layanan.
   */
  image?: string;
  imageAlt?: string;
}

/** Periksa kembali isi tiap layanan agar sesuai kebijakan perusahaan yang sebenarnya. */
export const SERVICES_LIST: ServiceDetailItem[] = [
  {
    id: "consultation",
    title: "Consultation & Needs Assessment",
    shortTitle: "Consultation",
    iconName: "consultation",
    description:
      "We start by understanding your kitchen needs, from capacity and workflow to the type of menu you serve. Our sales team then recommends equipment that suits your space.",
    bullets: [
      "Review of kitchen capacity and workflow",
      "Equipment recommendations for your menu",
      "Commercial and household kitchens",
      "Order through our website or with our sales team",
    ],
  },
  {
    id: "procurement",
    title: "Kitchen Equipment Supply",
    shortTitle: "Equipment",
    iconName: "equipment",
    description:
      "We supply commercial and household kitchen equipment, so restaurants, hotels, cafes, catering kitchens, offices, and homes can find what they need in one place.",
    bullets: [
      "Stainless steel tables",
      "Cabinet sinks",
      "Exhaust hoods",
      "Chillers",
    ],
  },
  {
    id: "fabrication",
    title: "Custom Furniture & Kitchens",
    shortTitle: "Custom",
    iconName: "custom",
    description:
      "Beyond standard equipment, we build custom furniture and kitchens shaped around your space and the way your team works.",
    bullets: [
      "Custom furniture made to fit your space",
      "Household custom kitchens",
      "Planned around how you actually cook and work",
      "Installed by our own team",
    ],
  },
  {
    id: "installation",
    title: "Installation & Setup",
    shortTitle: "Installation",
    iconName: "installation",
    description:
      "Our technicians install, level, and connect every unit, then test it before handover, so your equipment is ready for immediate use.",
    bullets: [
      "Installed by our own technicians",
      "Every unit tested before handover",
      "Ready-to-use setup with minimal downtime",
      "Planned around your kitchen layout",
    ],
  },
  {
    id: "inspection",
    title: "Inspection & Handover",
    shortTitle: "Inspection",
    iconName: "inspection",
    description:
      "Each piece of equipment is inspected before handover, so your kitchen runs smoothly from day one.",
    bullets: [
      "Every unit inspected before handover",
      "Kitchen ready to use from day one",
      "Handover once everything is in place",
    ],
  },
  {
    id: "delivery",
    title: "Delivery & Coverage",
    shortTitle: "Delivery",
    iconName: "delivery",
    description:
      "Tell us your location and we will arrange delivery and installation for your project, for businesses and households alike.",
    bullets: [
      "Delivery and installation across Greater Jakarta",
      "Projects outside the city on request",
      "Restaurants, hotels, cafes, catering kitchens, and offices",
      "Household kitchens too",
    ],
  },
  {
    id: "maintenance",
    title: "Support & Maintenance",
    shortTitle: "Support",
    iconName: "support",
    description:
      "Our 24/7 service line is there when you need help, from questions about your equipment to maintenance support, with a quick response from our team.",
    bullets: [
      `24/7 service line: ${COMPANY.serviceLine.display}`,
      "Maintenance support for your equipment",
      "Quick response from our team",
      "Reach us by phone or through our website",
    ],
  },
  {
    id: "warranty",
    title: "Warranty Coverage",
    shortTitle: "Warranty",
    iconName: "warranty",
    description:
      "Warranty coverage depends on the product and the type of service. The details are stated in your quotation, so you know exactly what is covered.",
    bullets: [
      "Coverage depends on the product and service",
      "Details stated in your quotation",
      "Ask our team before you order",
    ],
  },
];
