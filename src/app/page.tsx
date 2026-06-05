import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TeamSection } from "@/components/sections/TeamSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <TrustSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <MembershipSection />
        <BookingSection />
        <GallerySection />
        <TestimonialsSection />
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
