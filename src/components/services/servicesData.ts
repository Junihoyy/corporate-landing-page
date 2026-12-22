export type ServiceIconName =
  | "consultation"
  | "equipment"
  | "custom"
  | "installation"
  | "inspection"
  | "delivery"
  | "support"
  | "warranty";

export interface ServiceDescriptionPart {
  text: string;
  highlight?: boolean;
}

export interface ServiceDetailItem {
  id: string;
  title: string;
  /** Judul pendek untuk bar navigasi cepat di banner. */
  shortTitle: string;
  /** Nama ikon SVG bawaan (lihat ServiceIcon.tsx). */
  iconName: ServiceIconName;
  /** Path ikon lama, dipertahankan untuk komponen lain yang mungkin masih memakainya. */
  icon: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  descriptionParts: ServiceDescriptionPart[];
  bullets: string[];
}

const LEGACY_ICON = "/images/home/services-icon-installation.png";

/**
 * Ganti `image` per layanan bila sudah ada foto masing-masing,
 * mis. "/images/services/service-delivery.png".
 */
const DEFAULT_SERVICE_IMAGE =
  "/images/services/service-installation-technician.png";
const DEFAULT_SERVICE_IMAGE_ALT =
  "Technician working with stainless steel and brass kitchen fittings";

export const SERVICES_LIST: ServiceDetailItem[] = [
  {
    id: "service-consultation",
    title: "Consultation & Needs Assessment",
    shortTitle: "Consultation",
    iconName: "consultation",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "left",
    descriptionParts: [
      { text: "We start by understanding your kitchen needs, from " },
      { text: "capacity and workflow", highlight: true },
      { text: " to the type of menu you serve. Our sales team will " },
      { text: "guide you to the right equipment", highlight: true },
      { text: " for your space." },
    ],
    bullets: [
      "Review of kitchen capacity and workflow",
      "Equipment recommendations for your menu type",
      "Commercial and residential kitchens welcome",
      "Order through our website or directly with our sales team",
    ],
  },
  {
    id: "service-equipment",
    title: "Kitchen Equipment Supply",
    shortTitle: "Equipment",
    iconName: "equipment",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "right",
    descriptionParts: [
      { text: "We provide " },
      {
        text: "commercial and residential kitchen equipment",
        highlight: true,
      },
      { text: ", so hotels, cafes, catering kitchens, hospitals, and homes can " },
      { text: "find what they need in one place", highlight: true },
      { text: "." },
    ],
    bullets: [
      "Stainless steel tables",
      "Cabinet sinks",
      "Exhaust hoods",
      "Chillers",
    ],
  },
  {
    id: "service-custom",
    title: "Custom Furniture & Kitchens",
    shortTitle: "Custom",
    iconName: "custom",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "left",
    descriptionParts: [
      { text: "Beyond standard equipment, we provide " },
      { text: "custom furniture and residential custom kitchens", highlight: true },
      { text: " shaped around " },
      { text: "your space and your workflow", highlight: true },
      { text: "." },
    ],
    bullets: [
      "Custom furniture made to fit your space",
      "Residential custom kitchens",
      "Planned around how you actually cook and work",
      "Installed by our own team",
    ],
  },
  {
    id: "service-installation",
    title: "Installation & Setup",
    shortTitle: "Installation",
    iconName: "installation",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "right",
    descriptionParts: [
      { text: "Our professional technicians handle every installation with " },
      { text: "precision and care to guarantee", highlight: true },
      { text: " that your equipment is ready for immediate use. With " },
      {
        text: "years of expertise, they follow strict safety and quality standards",
        highlight: true,
      },
      {
        text: ", ensuring each unit is properly set up, tested, and optimized for performance.",
      },
    ],
    bullets: [
      "Installed by certified and experienced technicians",
      "Ensures safety and optimal performance",
      "Ready-to-use setup with minimal downtime",
      "Guaranteed compliance with quality standards",
    ],
  },
  {
    id: "service-inspection",
    title: "Inspection & Handover",
    shortTitle: "Inspection",
    iconName: "inspection",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "left",
    descriptionParts: [
      { text: "Each piece of equipment is " },
      { text: "thoroughly inspected before handover", highlight: true },
      { text: ", ensuring your kitchen " },
      { text: "runs smoothly from day one", highlight: true },
      { text: "." },
    ],
    bullets: [
      "Every unit inspected before handover",
      "Kitchen ready to use from day one",
      "Smooth start with minimal downtime",
      "Handover once everything is in place",
    ],
  },
  {
    id: "service-delivery",
    title: "Delivery & Coverage",
    shortTitle: "Delivery",
    iconName: "delivery",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "right",
    descriptionParts: [
      { text: "We deliver and handle installation projects " },
      {
        text: "across Greater Jakarta and throughout Indonesia",
        highlight: true,
      },
      { text: ", for businesses and households alike." },
    ],
    bullets: [
      "Delivery and installation across Greater Jakarta",
      "Projects handled throughout Indonesia",
      "Hotels, cafes, catering kitchens, hospitals, and corporate pantries",
      "Residential kitchens too",
    ],
  },
  {
    id: "service-support",
    title: "Support & Maintenance",
    shortTitle: "Support",
    iconName: "support",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "left",
    descriptionParts: [
      { text: "Our " },
      { text: "24/7 service line", highlight: true },
      { text: " is there when you need help, from questions about your equipment to " },
      { text: "maintenance support", highlight: true },
      { text: ", with a quick response from our team." },
    ],
    bullets: [
      "24/7 service line: (021) 4788 - 2634",
      "Maintenance support for your equipment",
      "Quick response from our team",
      "Reach us by phone or through our website",
    ],
  },
  {
    id: "service-warranty",
    title: "Warranty Coverage",
    shortTitle: "Warranty",
    iconName: "warranty",
    icon: LEGACY_ICON,
    image: DEFAULT_SERVICE_IMAGE,
    imageAlt: DEFAULT_SERVICE_IMAGE_ALT,
    imageSide: "right",
    descriptionParts: [
      { text: "All Multikon products and installation services include an " },
      { text: "official workmanship and product warranty", highlight: true },
      { text: ", so you can " },
      { text: "buy and build with confidence", highlight: true },
      { text: "." },
    ],
    bullets: [
      "Official product warranty",
      "Workmanship warranty on installation",
      "Covers all Multikon products and installation services",
      "Ask our team for coverage details",
    ],
  },
];
