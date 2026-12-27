import type { Metadata } from "next";
import TopBar from "@/components/home/TopBar";
import Navbar from "@/components/home/Navbar";
import ShopHeroBanner from "@/components/shop/ShopHeroBanner";
import ProductCatalog from "@/components/shop/ProductCatalog";
import ShopGuide from "@/components/shop/ShopGuide";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Shop | CV. Multikon Erindotama",
  description:
    "Browse kitchen equipment from CV. Multikon Erindotama and add products to your quote list.",
};

export default function ShopPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <ShopHeroBanner />
        <ProductCatalog />
        <ShopGuide />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}

