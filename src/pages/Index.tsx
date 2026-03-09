import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InnovationSection from "@/components/InnovationSection";
import PersonalizationSection from "@/components/PersonalizationSection";
import OccasionsSection from "@/components/OccasionsSection";
import GallerySection from "@/components/GallerySection";
import ShopSection from "@/components/ShopSection";
import BrandStorySection from "@/components/BrandStorySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <InnovationSection />
      <PersonalizationSection />
      <OccasionsSection />
      <GallerySection />
      <ShopSection />
      <BrandStorySection />
      <Footer />
    </div>
  );
};

export default Index;
