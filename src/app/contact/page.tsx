import type { Metadata } from "next";
import TopBar from "@/components/home/TopBar";
import Navbar from "@/components/home/Navbar";
import ContactHeroBanner from "@/components/contact/ContactHeroBanner";
import ContactChannels from "@/components/contact/ContactChanels";
import ContactFormSection from "@/components/contact/ContactFormSection";
import LocationSection from "@/components/contact/LocationSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Contact Us | CV. Multikon Erindotama",
  description:
    "Contact CV. Multikon Erindotama for commercial kitchen equipment, installation, custom fabrication, and 24/7 maintenance support.",
};

export default function ContactPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <ContactHeroBanner />
        <ContactChannels />
        <ContactFormSection />
        <LocationSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
