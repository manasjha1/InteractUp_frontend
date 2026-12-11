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
import { defaultCarouselItems } from "../components/wheel-carousel";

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
        <section className="nc-wheel-section home-band-dark" aria-label="Explore InteractUp">
          <div className="nc-wheel-heading">
            <p className="nc-wheel-eyebrow">INTERACTUP EXPERIENCES</p>
            <h2>Find your next move.</h2>
            <p>Practise, connect, and build momentum with tools made for everyday growth.</p>
          </div>
          <div className="home-experience-grid">
            {defaultCarouselItems.map((item) => (
              <a className="home-experience-card" href={item.href} key={item.id}>
                {item.image && <img src={item.image} alt="" />}
                <div>
                  <span>{item.category}</span>
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                  <strong>{item.cta}</strong>
                </div>
              </a>
            ))}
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
        instantBackToTop
      />
    </div>
  );
}
