import type { Metadata } from "next";
import TopBar from "@/components/home/TopBar";
import Navbar from "@/components/home/Navbar";
import ServicesHeroBanner from "@/components/services/ServicesHeroBanner";
import ServicesListSection from "@/components/services/ServicesListSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Services | CV. Multikon Erindotama",
  description:
    "Explore CV. Multikon Erindotama commercial kitchen services including professional installation, setup, safety compliance, and technical support.",
};

export default function ServicesPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <ServicesHeroBanner />
        <ServicesListSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
