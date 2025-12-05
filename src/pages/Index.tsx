import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PainPointsSection from "@/components/landing/PainPointsSection";
import ServicesSection from "@/components/landing/ServicesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import ComparisonSection from "@/components/landing/ComparisonSection";
import Footer from "@/components/landing/Footer";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <div className="-mt-12">
        <PainPointsSection />
      </div>
      <div className="-mt-8">
        <ServicesSection />
      </div>
      <div className="-mt-8">
        <TestimonialsSection />
      </div>
      <div className="-mt-8">
        <ComparisonSection />
      </div>
      <div className="-mt-8">
        <Footer />
      </div>
      <ChatBot />
    </main>
  );
};

export default Index;
