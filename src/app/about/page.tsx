import type { Metadata } from "next";
import AboutHeroBanner from "@/components/about/AboutHeroBanner";
import CompanyOverview from "@/components/about/CompanyOverview";
import OurStorySection from "@/components/about/OurStorySection";
import HowWeWorkSection from "@/components/about/HowWeWorkSection";
import TeamSection from "@/components/about/TeamSection";
import WatchVideoSection from "@/components/about/WatchVideoSection";

export const metadata: Metadata = {
  title: "About Us | Multikon Erindotama",
  description:
    "Learn how CV. Multikon Erindotama supplies, installs, and services kitchen equipment, and meet the team behind our work.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroBanner />
      <CompanyOverview />
      <OurStorySection />
      <HowWeWorkSection />
      <TeamSection />
      <WatchVideoSection />
    </>
  );
}
