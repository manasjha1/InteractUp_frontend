import type { Route } from "./+types/home";
import { HeroSection } from "../components/home/HeroSection";
import { ImpactGrowthSection } from "../components/home/ImpactGrowthSection";
import { UniversityImmersionSection } from "../components/home/UniversityImmersionSection";
import { Navbar } from "../components/layout/Navbar";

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
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ImpactGrowthSection />
        <UniversityImmersionSection />
      </main>
    </>
  );
}
