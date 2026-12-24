export type CategoryId = "sinks" | "refrigeration" | "cooking";
export type ImageKind = "sink" | "chiller" | "grill";
export type SortId = "featured" | "price-asc" | "price-desc" | "name";

export interface Variant {
  id: string;
  label: string;
  /** Harga dalam rupiah. */
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  imageKind: ImageKind;
  summary: string;
  features: string[];
  /** Nama pilihan ukuran, mis. "Width" atau "Capacity". */
  variantLabel: string;
  variants: Variant[];
  specs: { label: string; value: string }[];
}

export interface QuoteLine {
  key: string;
  product: Product;
  variant: Variant;
  qty: number;
}

/** Ganti dengan kontak perusahaan yang sebenarnya. */
export const SHOP_CONTACT = {
  whatsapp: "6281399096871",
  email: "multikonerindotama@gmail.com",
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "sinks", label: "Sinks & Cabinets" },
  { id: "refrigeration", label: "Refrigeration" },
  { id: "cooking", label: "Cooking Equipment" },
];

export const PRICE_RANGES = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "under-15", label: "Under Rp 15 million", min: 0, max: 15_000_000 },
  { id: "15-25", label: "Rp 15 to 25 million", min: 15_000_000, max: 25_000_000 },
  { id: "over-25", label: "Above Rp 25 million", min: 25_000_000, max: Infinity },
];

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

const STAINLESS = { label: "Material", value: "Food-grade stainless steel" };
const CUSTOM_SIZE = { label: "Custom size", value: "Available on request" };

/**
 * DATA CONTOH. Nama produk, ukuran, dan harga di bawah ini hanya contoh agar
 * halaman bisa dicoba. Ganti dengan katalog dan harga asli sebelum dipublikasikan.
 * Ukuran yang berbeda dari satu produk digabung dalam satu kartu (variants),
 * bukan dijadikan kartu terpisah.
 */
export const PRODUCTS: Product[] = [
  {
    id: "double-bowl-sink-cabinet",
    name: "Double Bowl Sink Cabinet",
    category: "sinks",
    imageKind: "sink",
    summary: "Two-bowl stainless steel sink cabinet for washing and prep.",
    features: [
      "Two bowls for washing and rinsing",
      "Cabinet base for storage",
      "Made to suit commercial kitchen use",
    ],
    variantLabel: "Width",
    variants: [
      { id: "120", label: "120 cm", price: 12_000_000 },
      { id: "150", label: "150 cm", price: 14_500_000 },
      { id: "180", label: "180 cm", price: 17_000_000 },
    ],
    specs: [STAINLESS, { label: "Bowls", value: "Two" }, CUSTOM_SIZE],
  },
  {
    id: "compact-sink-cabinet",
    name: "Compact Sink Cabinet",
    category: "sinks",
    imageKind: "sink",
    summary: "Space-saving sink cabinet for smaller kitchens.",
    features: [
      "Compact footprint for tight spaces",
      "Cabinet base for storage",
      "Easy to clean stainless steel surfaces",
    ],
    variantLabel: "Width",
    variants: [
      { id: "90", label: "90 cm", price: 9_500_000 },
      { id: "100", label: "100 cm", price: 10_500_000 },
    ],
    specs: [STAINLESS, { label: "Best for", value: "Cafes and small kitchens" }, CUSTOM_SIZE],
  },
  {
    id: "sink-cabinet-backsplash",
    name: "Sink Cabinet with Backsplash",
    category: "sinks",
    imageKind: "sink",
    summary: "Adds a backsplash to protect the wall behind the sink.",
    features: [
      "Backsplash keeps water off the wall",
      "Cabinet base for storage",
      "Stainless steel construction",
    ],
    variantLabel: "Width",
    variants: [
      { id: "120", label: "120 cm", price: 13_500_000 },
      { id: "150", label: "150 cm", price: 15_500_000 },
    ],
    specs: [STAINLESS, { label: "Backsplash", value: "Included" }, CUSTOM_SIZE],
  },
  {
    id: "heavy-duty-sink-cabinet",
    name: "Heavy-Duty Sink Cabinet",
    category: "sinks",
    imageKind: "sink",
    summary: "Built for frequent use in commercial kitchens.",
    features: [
      "Sturdy build for daily commercial use",
      "Cabinet base for storage",
      "Food-grade stainless steel surfaces",
    ],
    variantLabel: "Width",
    variants: [
      { id: "150", label: "150 cm", price: 16_000_000 },
      { id: "180", label: "180 cm", price: 19_000_000 },
    ],
    specs: [STAINLESS, { label: "Best for", value: "Busy commercial kitchens" }, CUSTOM_SIZE],
  },
  {
    id: "compact-upright-chiller",
    name: "Compact Upright Chiller Cabinet",
    category: "refrigeration",
    imageKind: "chiller",
    summary: "Smaller upright cabinet for chilled storage.",
    features: [
      "Upright design saves floor space",
      "Stainless steel exterior",
      "Suited to cafes and smaller kitchens",
    ],
    variantLabel: "Capacity",
    variants: [
      { id: "400", label: "400 L", price: 12_500_000 },
      { id: "500", label: "500 L", price: 13_800_000 },
    ],
    specs: [{ label: "Type", value: "Upright cabinet" }, { label: "Exterior", value: "Stainless steel" }, CUSTOM_SIZE],
  },
  {
    id: "upright-chiller-cabinet",
    name: "Upright Chiller Cabinet",
    category: "refrigeration",
    imageKind: "chiller",
    summary: "Stainless steel upright cabinet for chilled storage.",
    features: [
      "Upright design for kitchen back-of-house",
      "Stainless steel exterior",
      "Choose the capacity that fits your volume",
    ],
    variantLabel: "Capacity",
    variants: [
      { id: "600", label: "600 L", price: 15_000_000 },
      { id: "800", label: "800 L", price: 18_500_000 },
      { id: "1000", label: "1,000 L", price: 22_000_000 },
      { id: "1200", label: "1,200 L", price: 26_000_000 },
    ],
    specs: [{ label: "Type", value: "Upright cabinet" }, { label: "Exterior", value: "Stainless steel" }, CUSTOM_SIZE],
  },
  {
    id: "upright-freezer-cabinet",
    name: "Upright Freezer Cabinet",
    category: "refrigeration",
    imageKind: "chiller",
    summary: "Upright cabinet for frozen storage.",
    features: [
      "Upright design for kitchen back-of-house",
      "Stainless steel exterior",
      "Choose the capacity that fits your volume",
    ],
    variantLabel: "Capacity",
    variants: [
      { id: "600", label: "600 L", price: 17_500_000 },
      { id: "800", label: "800 L", price: 21_000_000 },
      { id: "1000", label: "1,000 L", price: 25_000_000 },
    ],
    specs: [{ label: "Type", value: "Upright cabinet" }, { label: "Storage", value: "Frozen" }, CUSTOM_SIZE],
  },
  {
    id: "compact-gas-charbroiler",
    name: "Compact Gas Charbroiler with Oven",
    category: "cooking",
    imageKind: "grill",
    summary: "Gas charbroiler with oven for smaller cooking lines.",
    features: [
      "Gas-fired charbroiler with oven below",
      "Stainless steel body",
      "Fits smaller cooking lines",
    ],
    variantLabel: "Width",
    variants: [
      { id: "60", label: "60 cm", price: 16_500_000 },
      { id: "75", label: "75 cm", price: 18_500_000 },
    ],
    specs: [{ label: "Fuel", value: "Gas" }, { label: "Body", value: "Stainless steel" }, CUSTOM_SIZE],
  },
  {
    id: "gas-charbroiler-oven",
    name: "Gas Charbroiler with Oven",
    category: "cooking",
    imageKind: "grill",
    summary: "Commercial gas charbroiler with an oven below.",
    features: [
      "Gas-fired charbroiler with oven below",
      "Stainless steel body",
      "Connected and tested on site by our team",
    ],
    variantLabel: "Width",
    variants: [
      { id: "60", label: "60 cm", price: 19_500_000 },
      { id: "90", label: "90 cm", price: 24_000_000 },
      { id: "120", label: "120 cm", price: 29_500_000 },
    ],
    specs: [{ label: "Fuel", value: "Gas" }, { label: "Body", value: "Stainless steel" }, CUSTOM_SIZE],
  },
  {
    id: "heavy-duty-gas-charbroiler",
    name: "Heavy-Duty Gas Charbroiler with Oven",
    category: "cooking",
    imageKind: "grill",
    summary: "Wider charbroiler for high-volume cooking lines.",
    features: [
      "Gas-fired charbroiler with oven below",
      "Wider cooking surface",
      "Stainless steel body",
    ],
    variantLabel: "Width",
    variants: [
      { id: "90", label: "90 cm", price: 27_000_000 },
      { id: "120", label: "120 cm", price: 33_000_000 },
      { id: "150", label: "150 cm", price: 39_000_000 },
    ],
    specs: [{ label: "Fuel", value: "Gas" }, { label: "Body", value: "Stainless steel" }, CUSTOM_SIZE],
  },
];

export const formatRupiah = (value: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;

export const quoteKey = (productId: string, variantId: string) =>
  `${productId}:${variantId}`;

export function buildQuoteText(lines: QuoteLine[]) {
  const items = lines
    .map(
      (l) =>
        `- ${l.product.name} (${l.product.variantLabel}: ${l.variant.label}) x${l.qty}`,
    )
    .join("\n");
  return `Hello Multikon Erindotama, I would like to request a quote for:\n${items}\n\nThank you.`;
}
