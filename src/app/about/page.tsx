import type { Metadata } from "next";
import TopBar from "@/components/home/TopBar";
import Navbar from "@/components/home/Navbar";
import AboutHeroBanner from "@/components/about/AboutHeroBanner";
import WhoWeAre from "@/components/home/WhoWeAre";
import OurStorySection from "@/components/about/OurStorySection";
import TeamSection from "@/components/about/TeamSection";
import HowWeWorkSection from "@/components/about/HowWeWorkSection";
import RecentProjects from "@/components/home/RecentProjects";
import WatchVideoSection from "@/components/about/WatchVideoSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "About Us | CV. Multikon Erindotama",
  description:
    "Learn about CV. Multikon Erindotama — our story, leadership team, workflow, and commitment to commercial kitchen equipment, installation, and maintenance.",
};

export default function AboutPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <AboutHeroBanner />
        <WhoWeAre showViewMore={false} highlightFirstCard={false} />
        <OurStorySection />
        <TeamSection />
        <HowWeWorkSection />
        <RecentProjects />
        <WatchVideoSection />
        <WhyChooseUs showViewMore={false} />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
