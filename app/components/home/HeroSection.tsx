import { ArrowUpRight, ChevronRight, Sparkles } from "lucide-react";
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
    <section ref={sectionRef} id="hero" className="hero-shell inspecta-hero">
      <div className="hero-container">
        <div className="hero-panel">
          <div className="hero-content inspecta-hero-content">
            <p
              className="text-xs text-gray-600 font-mono font-medium mx-auto my-5"
              data-hero-eyebrow
            >
              INTERACTUP <span aria-hidden="true">·</span> SPEAKING &amp;
              PERSONAL GROWTH
            </p>

            <h1
              data-hero-title
              className="text-4xl"
              aria-label="Start nervous. Leave national."
            >
              <span className="">
                Start <span className="hero-title-capsule">nervous.</span>
              </span>
              <span className="hero-title-line">
                Leave <span className="hero-title-accent">national.</span>
              </span>
            </h1>

            <p data-hero-copy className="hero-description">
              Practise speaking, find your circle and build the confidence to
              take your voice from your first 30-second speech to a national
              stage.
            </p>

            <div data-hero-actions className="hero-actions">
              <Button
                render={<a href="/booth" />}
                nativeButton={false}
                className="min-h-10 px-6 text-xs font-medium text-white bg-black rounded-full"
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
            {/* <div className="hero-social-proof">
              <div className="hero-social-avatars" aria-hidden="true">
                <span><img src="/community-avatars/avatar-1.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-2.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-3.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-4.png" alt="" /></span>
                <span><img src="/community-avatars/avatar-5.png" alt="" /></span>
              </div>
            </div> */}
          </div>



          <div data-hero-art className="hero-art-wrap inspecta-compass-wrap">
            <HeroVisual />
            {/* <div className="hero-scroll-cue">
              <span>SCROLL TO EXPLORE</span>
              <span className="hero-scroll-arrow" aria-hidden="true">
                ↓
              </span>
            </div> */}
          </div>
        </div>


      </div>
      <div className="hero-doodle hero-doodle-mic" aria-hidden="true">
        <img
          className="hero-sticker-image"
          src="/hero-sticker.svg"
          alt=""
        />
        <Sparkles className="hero-doodle-spark" size={16} />
      </div>
      <div className="hero-doodle hero-doodle-bulb" aria-hidden="true">
        <img className="w-60 h-40" src="/hero-bulb.svg" alt="" />
      </div>
      <div
        className="hero-doodle hero-doodle-left-spark"
        aria-hidden="true"
      >
        <img className="w-20 h-18 rotate-6" src="/hero-spark.svg" alt="" />
      </div>
      <div
        className="hero-doodle hero-doodle-right-spark"
        aria-hidden="true"
      >
        <img
          className="w-20 h-18 rotate-6"
          src="/hero-spark-orange.svg"
          alt=""
        />
      </div>
    </section>
  );
}
