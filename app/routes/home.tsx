import { useEffect, useRef, useState } from "react";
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
import { AmbientLayers } from "../components/nicecrate/AmbientLayers";
import { CustomCursor } from "../components/nicecrate/CustomCursor";
import { ScrollProgressRail } from "../components/nicecrate/ScrollProgressRail";
import { QuickDock } from "../components/nicecrate/QuickDock";
import {
  defaultCarouselItems,
  WheelCarousel,
} from "../components/wheel-carousel";
import {
  prefersReducedMotion,
  registerGsapPlugins,
  ScrollSmoother,
  ScrollTrigger,
} from "~/lib/gsap";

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
  const wheelTriggerRef = useRef<ReturnType<typeof ScrollTrigger.create> | null>(null);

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

    const wheelSection = document.querySelector<HTMLElement>(".nc-wheel-section");
    if (wheelSection) {
      wheelTriggerRef.current = ScrollTrigger.create({
        trigger: wheelSection,
        start: "top top",
        end: "+=100%",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
      });
    }

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.clearTimeout(refreshId);
      wheelTriggerRef.current?.kill();
      smoother.kill();
    };
  }, []);

  return (
    <>
      <AmbientLayers focusMode={focusMode} />
      <CustomCursor />
      <ScrollProgressRail />
      <Navbar />
      <QuickDock />

      <div id="smooth-wrapper" className="nc-dot-grid">
        <div id="smooth-content">
          <main>
            <HeroSection />
            <section className="nc-wheel-section" aria-label="Explore InteractUp">
              <div className="nc-wheel-heading">
                <p className="nc-wheel-eyebrow">INTERACTUP EXPERIENCES</p>
                <h2>Find your next move.</h2>
                <p>Practise, connect, and build momentum with tools made for everyday growth.</p>
              </div>
              <div className="nc-wheel-frame">
                <WheelCarousel
                  items={defaultCarouselItems}
                  mode="custom"
                  photoSide="left"
                  photoWidth={64}
                  photoAspect="3/4"
                  contentWidth={964}
                  gap={100}
                  photoRadius={16}
                  crossfade={0.45}
                  radius={330}
                  spacing={14}
                  visibleItems={3}
                  apexInset={18}
                  showMarker={true}
                  markerSize={18}
                  markerGap={18}
                  scrollSpeed={0.007}
                  dragSpeed={0.016}
                  snap={true}
                  momentum={true}
                  edgeFade={true}
                  edgeFadeSize={30}
                  background="transparent"
                  textColor="rgba(180, 90, 20, 0.45)"
                  selectedColor="#b4541e"
                  markerColor="#b4541e"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            </section>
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
          />
        </div>
      </div>
    </>
  );
}
