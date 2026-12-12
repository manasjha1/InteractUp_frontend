import { useState } from "react";
import type { Route } from "./+types/home";
import { HeroSection } from "../components/home/HeroSection";
import { GoodwillFoundationsSection } from "../components/home/GoodwillFoundationsSection";
import { ImpactGrowthSection } from "../components/home/ImpactGrowthSection";
import { UniversityImmersionSection } from "../components/home/UniversityImmersionSection";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { CommunityTestimonialsSection } from "../components/home/CommunityTestimonialsSection";
import { StartupLaunchpadSection } from "../components/home/StartupLaunchpadSection";
import { MindNutrientsSection } from "../components/home/MindNutrientsSection";
import { QuickDock } from "../components/nicecrate/QuickDock";
import StackScrollReveal from "../components/stack-scroll-reveal";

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
  const [focusMode, setFocusMode] = useState(false);

  return (
    <div className={`home-page ${focusMode ? "is-focused" : ""}`}>
      <Navbar simple />
      <QuickDock />
      <main>
        <HeroSection />
        <StackScrollReveal />
        <ImpactGrowthSection />
        <GoodwillFoundationsSection />
        <UniversityImmersionSection />
        <StartupLaunchpadSection />
        <MindNutrientsSection />
        <CommunityTestimonialsSection />
      </main>
      <Footer
        focusMode={focusMode}
        onToggleFocus={() => setFocusMode((prev) => !prev)}
        instantBackToTop
      />
    </div>
  );
}
