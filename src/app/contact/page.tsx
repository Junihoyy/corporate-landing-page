import type { Metadata } from "next";
import ContactHeroBanner from "@/components/contact/ContactHeroBanner";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactFormSection from "@/components/contact/ContactFormSection";
import LocationSection from "@/components/contact/LocationSection";
import FaqSection from "@/components/shared/FaqSection";

export const metadata: Metadata = {
  title: "Contact | Multikon Erindotama",
  description:
    "Contact our team by phone, WhatsApp, email, or form. Find our address and opening hours.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroBanner />
      <ContactChannels />
      <ContactFormSection />
      <LocationSection />
      <FaqSection />
    </>
  );
}
