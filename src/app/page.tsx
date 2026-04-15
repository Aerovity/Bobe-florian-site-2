import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutSection from "@/components/sections/AboutSection";
import PortfolioBanner from "@/components/sections/PortfolioBanner";
import SocialNetworks from "@/components/sections/SocialNetworks";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      {/* Page-level background */}
      <div
        className="fixed inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse at 30% 20%, #e8effd 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, #e8effd 0%, transparent 45%), #efeefd" }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <SocialProofSection />
        <TestimonialsSection />
        <AboutSection />
        <PortfolioBanner />
        <SocialNetworks />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
