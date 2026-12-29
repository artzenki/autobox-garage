import { ContactSection } from "@/components/ContactSection";
import { DirectionsCard } from "@/components/DirectionsCard";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Navbar } from "@/components/Navbar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { SpecialtyAlignment } from "@/components/SpecialtyAlignment";
import { TowingBanner } from "@/components/TowingBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServicesGrid />
        <SpecialtyAlignment />
        <TowingBanner />
        <DirectionsCard />
        <ContactSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
