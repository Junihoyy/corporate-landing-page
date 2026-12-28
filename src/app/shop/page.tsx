import type { Metadata } from "next";
import ShopHeroBanner from "@/components/shop/ShopHeroBanner";
import ProductCatalog from "@/components/shop/ProductCatalog";
import ShopGuide from "@/components/shop/ShopGuide";

export const metadata: Metadata = {
  title: "Shop | Multikon Erindotama",
  description:
    "Browse sink cabinets, refrigeration, and cooking equipment. Add items to your quote list and our team will confirm the details.",
};

export default function ShopPage() {
  return (
    <>
      <ShopHeroBanner />
      <ProductCatalog />
      <ShopGuide />
    </>
  );
}
