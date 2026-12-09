import { useEffect, useRef } from "react";
import { ArrowUpRight, Mic, Sparkles } from "lucide-react";
import {
  gsap,
  registerGsapPlugins,
  ScrambleTextPlugin,
  ScrollTrigger,
  SplitText,
} from "~/lib/gsap";
import { InkButton } from "~/components/ui/InkButton";

export function BoothPromoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    void ScrollTrigger;
    void ScrambleTextPlugin;

    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector<HTMLElement>("#booth-promo-title");
        const split = heading
          ? SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              linesClass: "nc-split-line-mask",
            })
          : null;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tl.to("[data-booth-eyebrow-text]", {
          duration: 0.6,
          scrambleText: {
            text: "SPEAKING PRACTICE",
            chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ ",
            speed: 0.75,
          },
        })
          .from(
            split ? split.lines : "#booth-promo-title",
            { yPercent: 110, autoAlpha: 0, duration: 0.75, stagger: 0.09 },
            0.08,
          )
          .from(
            "[data-booth-fade]",
            { y: 20, autoAlpha: 0, duration: 0.55, stagger: 0.08 },
            0.22,
          )
          .from(
            "[data-booth-visual]",
            { scale: 0.94, y: 26, autoAlpha: 0, duration: 0.85 },
            0.18,
          );

        gsap.to("[data-booth-visual]", {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        return () => split?.revert();
      });
    }, section);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="booth-promo-section"
      aria-labelledby="booth-promo-title"
    >
      <div className="booth-promo-container">
        <div className="booth-promo-grid">
          <div className="booth-promo-copy">
            <p className="booth-promo-eyebrow">
              <Mic size={15} className="text-[#a574f4]" aria-hidden="true" />
              <span data-booth-eyebrow-text>SPEAKING PRACTICE</span>
            </p>
            <h2 id="booth-promo-title">
              Your next big idea starts with
              <span>one brave minute.</span>
            </h2>
            <p data-booth-fade className="booth-promo-description">
              Step into the Speaker Booth for a spontaneous prompt, a timer
              that fits your practice, and instant feedback on your delivery.
            </p>
            <div data-booth-fade className="booth-promo-actions">
              <InkButton href="/booth" variant="dark">
                Try the booth
              </InkButton>
              <InkButton
                href="/booth"
                variant="outline"
                icon={<Sparkles size={15} aria-hidden="true" />}
              >
                Start a challenge
              </InkButton>
            </div>
            <p data-booth-fade className="booth-promo-note">
              Pick a prompt. Find your flow. Get a little better every time.
            </p>
          </div>

          <div data-booth-visual className="booth-promo-visual">
            <img
              src="/speaker-booth-preview.svg"
              alt="Speaker Booth preview showing a speech prompt, countdown timer, waveform, and performance scorecard"
              width="760"
              height="600"
              loading="lazy"
            />
            <a
              className="booth-promo-visual-link"
              href="/booth"
              data-cursor="Open"
            >
              Open Speaker Booth
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
