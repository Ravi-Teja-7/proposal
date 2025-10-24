import LandingSection from "@/components/LandingSection";
import TripGallery from "@/components/TripGallery";
import MemorySection from "@/components/MemorySection";
import ProposalSection from "@/components/ProposalSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <LandingSection />
      <TripGallery />
      <MemorySection />
      <ProposalSection />
      <Footer />
    </div>
  );
};

export default Index;
