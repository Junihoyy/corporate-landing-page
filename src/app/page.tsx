import TopBar from "@/components/home/TopBar";
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import WhoWeAre from "@/components/home/WhoWeAre";
import OurServices from "@/components/home/OurServices";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FavoriteProducts from "@/components/home/FavoriteProducts";
import ContactSection from "@/components/home/ContactSection";
import RecentProjects from "@/components/home/RecentProjects";
import NewsBlogs from "@/components/home/NewsBlogs";
import FaqSection from "@/components/home/FaqSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">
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
      </main>
      <Footer />
    </>
  );
}
