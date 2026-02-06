import { CarShowcase } from "@/components/features/CarShowcase";
import { Features } from "@/components/features/Features";
import { Hero } from "@/components/features/Hero";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ModelSpotlight } from "@/components/features/ModelSpotlight";
import { PerformanceStats } from "@/components/features/PerformanceStats";
import { Innovation } from "@/components/features/Innovation";
import { CinematicShowcase } from "@/components/features/CinematicShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <CinematicShowcase />
      <PerformanceStats />
      <ModelSpotlight />
      <CarShowcase />
      <Innovation />
      <Features />
      <Footer />
    </main>
  );
}
