import { AboutSection } from "@/components/home/about-section";
import { ContactCtaSection } from "@/components/home/contact-cta-section";
import { CoreTechnologySection } from "@/components/home/core-technology-section";
import { HeroSection } from "@/components/home/hero-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { PlatformDiagramSection } from "@/components/home/platform-diagram-section";
import { TailoredSolutionsSection } from "@/components/home/tailored-solutions-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <HeroSection />
      <CoreTechnologySection />
      <TailoredSolutionsSection />
      <IndustriesSection />
      <PlatformDiagramSection />
      <AboutSection />
      <ContactCtaSection />
      <Footer />
      {/* <DemoShowcaseSection />
      <CoreTechnologySection />
      <PlatformDiagramSection />

      <TailoredSolutionsSection />
      <AboutTeaserSection />
      <ContactCtaSection /> */}
    </main>
  );
}
