import type { Metadata } from "next";
import TopBar from "@/components/home/TopBar";
import Navbar from "@/components/home/Navbar";
import ProjectsHeroBanner from "@/components/projects/ProjectsHeroBanner";
import ProjectGallerySection from "@/components/projects/ProjectGallerySection";
import ProjectCapabilitiesSection from "@/components/projects/ProjectCapabilitiesSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Projects | CV. Multikon Erindotama",
  description:
    "Explore completed commercial kitchen projects by CV. Multikon Erindotama, including installation, custom stainless steel workstations, and cooking equipment.",
};

export default function ProjectsPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <ProjectsHeroBanner />
        <ProjectGallerySection />
        <ProjectCapabilitiesSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
