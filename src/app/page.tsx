import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatsBanner from "@/components/StatsBanner";
import VehicleCategories from "@/components/VehicleCategories";
import FleetCars from "@/components/FleetCars";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0e0e0f]">
      <Header />
      <HeroSection />
      <AboutSection />
      <StatsBanner />
      <VehicleCategories />
      <FleetCars />
      <ServicesSection />
      <Footer />
    </main>
  );
}
