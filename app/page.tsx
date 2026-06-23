import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { ImpactSnapshot } from "@/components/home/ImpactSnapshot";
import { MissionPillars } from "@/components/home/MissionPillars";
import { PartnersPreview } from "@/components/home/PartnersPreview";
import { ProgramsEcosystemSection } from "@/components/home/ProgramsEcosystemSection";
import { StoriesSection } from "@/components/home/StoriesSection";
import { SupportCta } from "@/components/home/SupportCta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MissionPillars />
        <ProgramsEcosystemSection />
        <ImpactSnapshot />
        <StoriesSection />
        <PartnersPreview />
        <SupportCta />
      </main>
      <Footer />
    </>
  );
}
