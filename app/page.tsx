import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { FeaturesSection } from "@/components/features-section";
import { AwarenessHub } from "@/components/awareness-hub";
import { DownloadSection } from "@/components/download-section";
import { Footer } from "@/components/footer";

export default function LandingPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <AwarenessHub />
      <DownloadSection />
      <Footer />
    </main>
  );
}
