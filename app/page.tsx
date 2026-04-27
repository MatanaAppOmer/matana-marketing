import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import Trust from "@/components/Trust";
import Problem from "@/components/Problem";
import BeforeAfter from "@/components/BeforeAfter";
import HowItWorks from "@/components/HowItWorks";
import Solution from "@/components/Solution";
import UseCases from "@/components/UseCases";
import WhyMatana from "@/components/WhyMatana";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Pilot from "@/components/Pilot";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import PilotFormModal from "@/components/PilotFormModal";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProofStrip />
      <Trust />
      <Problem />
      <BeforeAfter />
      <HowItWorks />
      <Solution />
      <UseCases />
      <WhyMatana />
      <Features />
      <Testimonials />
      <Pilot />
      <Pricing />
      <FinalCTA />
      <Footer />
      <PilotFormModal />
    </main>
  );
}
