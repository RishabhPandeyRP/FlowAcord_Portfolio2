import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import ProblemSection from "@/components/ProblemSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import TallySection from "@/components/TallySection";
import FlowBizSection from "@/components/FlowBizSection";
import FlowHrmsSection from "@/components/FlowHrmsSection";
import ControlFreaksSection from "@/components/ControlFreaksSection";
import AdoptionSection from "@/components/AdoptionSection";
import IndustriesSection from "@/components/IndustriesSection";
import VisionSection from "@/components/VisionSection";
import FaqSection from "@/components/FaqSection";
import WormholeCta from "@/components/WormholeCta";
import Footer from "@/components/Footer";

import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import { MotionProvider } from "@/components/MotionWrappers";

export default function Home() {
  return (
    <MotionProvider>
      <main style={{ minHeight: "100vh", backgroundColor: "var(--bg-black)" }}>
        <ButtonHoverEffect />
        {/* 1. Hero & Ticker Strip */}
        <Hero />
  
        {/* 1b. Products overview: FlowBiz & FlowHRMS */}
        <ProductsSection />
  
        {/* 2. Problem: Disconnected Systems */}
        <ProblemSection />
  
        {/* 3. FLOWACORD Ecosystem & Architecture */}
        <ArchitectureSection />
  
        {/* 4. Tally Compatibility: Keep Tally. Keep what works. */}
        <TallySection />
  
        {/* 5. FlowBiz Operations & CRM Suite */}
        <FlowBizSection />
  
        {/* 6. FlowHRMS Workforce & Payroll Suite */}
        <FlowHrmsSection />
  
        {/* 7. Business Owner Dashboard & AI Intelligence */}
        <ControlFreaksSection />
  
        {/* 8. Practical Adoption: Your Business, Your Way */}
        <AdoptionSection />
  
        {/* 9. Tailored Industry Solutions */}
        <IndustriesSection />
  
        {/* 10. Vision & Brand Philosophy: ALIGN. ACCELERATE. GROW. */}
        <VisionSection />
  
        {/* 11. Frequently Asked Questions */}
        <FaqSection />
  
        {/* 12. Final CTA with Executive Strategy Booking */}
        <WormholeCta />
  
        {/* 13. Official Footer with Verified Contact Info */}
        <Footer />
      </main>
    </MotionProvider>
  );
}
