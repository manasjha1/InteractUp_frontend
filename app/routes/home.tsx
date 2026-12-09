import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import { HeroSection } from "../components/home/HeroSection";
import { GoodwillFoundationsSection } from "../components/home/GoodwillFoundationsSection";
import { ImpactGrowthSection } from "../components/home/ImpactGrowthSection";
import { UniversityImmersionSection } from "../components/home/UniversityImmersionSection";
import { BoothPromoSection } from "../components/home/BoothPromoSection";
import { CircleMatchPromoSection } from "../components/home/CircleMatchPromoSection";
import { StreakArenaPromoSection } from "../components/home/StreakArenaPromoSection";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { CommunityTestimonialsSection } from "../components/home/CommunityTestimonialsSection";
import { StartupLaunchpadSection } from "../components/home/StartupLaunchpadSection";
import { MindNutrientsSection } from "../components/home/MindNutrientsSection";
import { AmbientLayers } from "../components/nicecrate/AmbientLayers";
import { CustomCursor } from "../components/nicecrate/CustomCursor";
import { ScrollProgressRail } from "../components/nicecrate/ScrollProgressRail";
import { IntroPreloader } from "../components/nicecrate/IntroPreloader";
import { QuickDock } from "../components/nicecrate/QuickDock";
import {
  prefersReducedMotion,
  registerGsapPlugins,
  ScrollSmoother,
  ScrollTrigger,
} from "~/lib/gsap";

export function meta({}: Route.MetaArgs) {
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

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;
    registerGsapPlugins();

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.8,
      effects: true,
      smoothTouch: 0.1,
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.clearTimeout(refreshId);
      smoother.kill();
    };
  }, []);

  return (
    <>
      <IntroPreloader />
      <AmbientLayers focusMode={focusMode} />
      <CustomCursor />
      <ScrollProgressRail />
      <Navbar />
      <QuickDock />

      <div id="smooth-wrapper" className="nc-dot-grid">
        <div id="smooth-content">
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
          <Footer
            focusMode={focusMode}
            onToggleFocus={() => setFocusMode((prev) => !prev)}
          />
        </div>
      </div>
    </>
  );
}
