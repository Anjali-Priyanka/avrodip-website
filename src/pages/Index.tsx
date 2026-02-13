import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AddressSection from "@/components/AddressSection";
import InitiativesSection from "@/components/InitiativesSection";
import UnitySection from "@/components/UnitySection";
import GallerySection from "@/components/GallerySection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AddressSection />
      <InitiativesSection />
      <UnitySection />
      <GallerySection />
      <FooterSection />
    </div>
  );
};

export default Index;
