import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import WhoWeAre from "@/components/home/WhoWeAre";
import OurServices from "@/components/home/OurServices";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FavoriteProducts from "@/components/home/FavoriteProducts";
import ContactSection from "@/components/home/ContactSection";
import RecentProjects from "@/components/home/RecentProjects";
import NewsBlogs from "@/components/home/NewsBlogs";
import FaqSection from "@/components/shared/FaqSection";
import NewsletterSection from "@/components/shared/NewsletterSection";
import LocalBusinessJsonLd from "@/components/seo/LocalBusinessJsonLd";

export const metadata: Metadata = {
  title: "Multikon Erindotama | Kitchen Equipment, Installation & Maintenance",
  description:
    "Kitchen equipment, custom stainless steel furniture, installation, and maintenance for restaurants, businesses, and households.",
};

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <Hero />
      <WhoWeAre />
      <OurServices />
      <WhyChooseUs />
      <FavoriteProducts />
      <ContactSection />
      <RecentProjects />
      <NewsBlogs />
      <FaqSection />
      <NewsletterSection />
    </>
  );
}
