import type { Metadata } from "next";
import ProjectsHeroBanner from "@/components/projects/ProjectsHeroBanner";
import ProjectGallerySection from "@/components/projects/ProjectGallerySection";
import ProjectCapabilitiesSection from "@/components/projects/ProjectCapabilitiesSection";

export const metadata: Metadata = {
  title: "Projects | Multikon Erindotama",
  description:
    "A selection of commercial kitchen installations, custom stainless steel work, and cooking equipment projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHeroBanner />
      <ProjectGallerySection />
      <ProjectCapabilitiesSection />
    </>
  );
}
