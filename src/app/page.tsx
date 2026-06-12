import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import CoreServices from "@/components/sections/CoreServices";
import BentoFeatures from "@/components/sections/BentoFeatures";
import ProcessMethodology from "@/components/sections/ProcessMethodology";
import TestimonialsStats from "@/components/sections/TestimonialsStats";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CoreServices />
      <BentoFeatures />
      <ProcessMethodology />
      <TestimonialsStats />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
