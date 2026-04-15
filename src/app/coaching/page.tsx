import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CoachingHeroSection from "@/components/sections/coaching/CoachingHeroSection";
import CoachingProductsSection from "@/components/sections/coaching/CoachingProductsSection";
import CoachingPricingSection from "@/components/sections/coaching/CoachingPricingSection";
import CoachingTestimonialsSection from "@/components/sections/coaching/CoachingTestimonialsSection";

export const metadata = {
  title: "Coaching | BOBE Florian",
  description:
    "Coaching en art digital par BOBE Florian. Feedback, Classroom et Mastery - choisissez la formule qui vous correspond et passez au niveau supérieur.",
};

export default function CoachingPage() {
  return (
    <div
      className="relative min-h-screen"
      style={{
        backgroundColor: "#7584d6",
        backgroundImage: "url('/assets/coaching/BG.webp')",
        backgroundSize: "100% auto",
        backgroundPosition: "top center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Navbar />
      <main className="relative">
        <CoachingHeroSection />
        <CoachingProductsSection />
        <CoachingPricingSection />
        <CoachingTestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
