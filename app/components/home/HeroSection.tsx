import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeroVisual } from "./HeroVisual";
import { PrimaryButton } from "../ui/Button";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .from("[data-hero-eyebrow]", { autoAlpha: 0, y: 14, duration: 0.55 })
          .from(
            "[data-hero-title]",
            { autoAlpha: 0, y: 26, duration: 0.78 },
            "-=0.28",
          )
          .from(
            "[data-hero-copy]",
            { autoAlpha: 0, y: 18, duration: 0.58 },
            "-=0.38",
          )
          .from(
            "[data-hero-actions] > *",
            { autoAlpha: 0, y: 12, duration: 0.45, stagger: 0.1 },
            "-=0.3",
          )
          .from(
            "[data-hero-art]",
            { autoAlpha: 0, scale: 0.91, duration: 0.9, ease: "power2.out" },
            "-=0.56",
          );
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-shell pt-27 pb-12"
    >
      <div className="hero-container">
        <div className="hero-panel">
          <div className="hero-content">
            <div
              data-hero-eyebrow
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B69AFF]/20 bg-[#7856F5]/9 px-3.5 py-2 text-[10px] font-semibold tracking-[0.19em] text-[#D4C6FF] sm:text-[11px]"
            >
              <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
              THE GROWTH NETWORK
            </div>

            <h1 data-hero-title className="hero-title">
              Discover your potential. <span>Create your impact.</span>
            </h1>

            <p
              data-hero-copy
              className="mt-5 max-w-125 text-[15px] leading-7 text-[#C4BED5] sm:text-base sm:leading-[1.8]"
            >
              A space to build skills, explore opportunities, connect with inspiring
              people and turn your ideas into meaningful impact.
            </p>

            <div data-hero-actions className="mt-7 flex flex-wrap items-center gap-3">
              <PrimaryButton href="/register" className="min-h-12 px-5">
                Join InteractUp <ArrowUpRight size={17} aria-hidden="true" />
              </PrimaryButton>
              <PrimaryButton
                href="/opportunities"
                variant="secondary"
                className="min-h-12 px-5"
              >
                Explore opportunities <ArrowDownRight size={16} aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>

          <div data-hero-art className="hero-art-wrap">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
