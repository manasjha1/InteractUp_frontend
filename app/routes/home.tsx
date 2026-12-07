import type { Route } from "./+types/home";
import { HeroSection } from "../components/home/HeroSection";
import { GoodwillFoundationsSection } from "../components/home/GoodwillFoundationsSection";
import { ImpactGrowthSection } from "../components/home/ImpactGrowthSection";
import { UniversityImmersionSection } from "../components/home/UniversityImmersionSection";
import { BoothPromoSection } from "../components/home/BoothPromoSection";
import { CircleMatchPromoSection } from "../components/home/CircleMatchPromoSection";
import { StreakArenaPromoSection } from "../components/home/StreakArenaPromoSection";
import { Navbar } from "../components/layout/Navbar";
import { CommunityTestimonialsSection } from "../components/home/CommunityTestimonialsSection";
import { StartupLaunchpadSection } from "../components/home/StartupLaunchpadSection";
import { MindNutrientsSection } from "../components/home/MindNutrientsSection";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "InteractUp — Discover your potential" },
    {
      name: "description",
      content:
        "Build skills, explore opportunities and connect with people who help you create meaningful impact.",
    },
  ];
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ImpactGrowthSection />

        <BoothPromoSection />
        <CircleMatchPromoSection />
        <StreakArenaPromoSection />
        <GoodwillFoundationsSection />
        <UniversityImmersionSection />
        <StartupLaunchpadSection />
        <MindNutrientsSection />
        <CommunityTestimonialsSection />
      </main>
    </>
  );
}
