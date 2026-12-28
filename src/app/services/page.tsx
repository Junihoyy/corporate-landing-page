import type { Metadata } from "next";
import ServicesHeroBanner from "@/components/services/ServicesHeroBanner";
import ServicesListSection from "@/components/services/ServicesListSection";
import IndustriesServed from "@/components/services/IndustriesServed";
import FaqSection from "@/components/shared/FaqSection";

export const metadata: Metadata = {
  title: "Services | Multikon Erindotama",
  description:
    "Consultation, equipment supply, custom fabrication, installation, delivery, and maintenance for your kitchen.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroBanner />
      <ServicesListSection />
      <IndustriesServed />
      <FaqSection />
    </>
  );
}
