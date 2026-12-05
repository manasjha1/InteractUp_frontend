import { ArrowDownRight, ArrowUpRight, Sparkles, WandSparkles, LoaderCircle, Check, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeroVisual } from "./HeroVisual";
import { Button } from "~/components/ui/Button";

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
            <h1 data-hero-title className="hero-title">
              Start nervous. <span>Leave national.</span>
            </h1>

            <p
              data-hero-copy
              className="mt-5 max-w-125 text-[15px] font-medium leading-7 text-[#666] sm:text-base sm:leading-[1.8]"
            >
              Practise speaking, find your circle and build the confidence to take
              your voice from your first 30-second speech to a national stage.
            </p>

            <div data-hero-actions className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                render={<a href="/booth" />}
                nativeButton={false}
                className="ui-button-primary min-h-10 px-6 text-xs font-semibold text-white"
              >
                Try the booth <ChevronRight size={17} aria-hidden="true" />
              </Button>
              <Button
                render={<a href="/register" />}
                nativeButton={false}
                variant="ghost"
                className="ui-button-secondary min-h-12 bg-white px-6 font-semibold hover:bg-black hover:text-white"
              >
                Join free <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
            </div>
            <div className="hero-social-proof my-10">
              <div className="hero-social-avatars" aria-hidden="true">
                <span><img src="/community-avatars/avatar-1.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-2.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-3.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-4.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-5.png" alt="" /></span>
              </div>
              <p className="hero-social-proof-label">
                <strong>100+</strong> Join our happy community
              </p>
            </div>
          </div>

          <div data-hero-art className="hero-art-wrap">
            <HeroVisual />
          </div>
          <div className="hero-floating-settings" aria-hidden="true">
            <span>Voice level <i /></span>
            <span>Next milestone <i /></span>
            <div className="hero-settings-track"><b /></div>
          </div>
          <div className="hero-floating-prompt" aria-hidden="true">
            <span className="hero-prompt-avatar">I</span>
            <span className="hero-prompt-copy">Practise a 30-second speech<br /><b>Build confidence one step at a time</b></span>
            <span className="hero-prompt-state"><WandSparkles size={16} /> Speaker Booth</span>
            <span className="hero-prompt-progress"><LoaderCircle size={16} /> Your voice is getting stronger...</span>
          </div>
          <div className="hero-floating-label" aria-hidden="true"><Check size={15} /> Start where you are</div>
        </div>
      </div>
    </section>
  );
}
