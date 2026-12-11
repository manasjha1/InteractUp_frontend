import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import {
  gsap,
  registerGsapPlugins,
  ScrollTrigger,
  SplitText,
} from "~/lib/gsap";
import { InkButton } from "~/components/ui/InkButton";

export function UniversityImmersionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    void ScrollTrigger;

    const section = sectionRef.current;
    if (!section || section.closest(".home-page")) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector<HTMLElement>(
          "#university-immersion-title",
        );
        const split = heading
          ? SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              linesClass: "nc-split-line-mask",
            })
          : null;

        gsap.from("[data-dark-badge]", {
          scale: 0,
          duration: 0.65,
          ease: "back.out(1.8)",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tl.from(
          split ? split.lines : "#university-immersion-title",
          { yPercent: 110, autoAlpha: 0, duration: 0.8, stagger: 0.09 },
          0,
        )
          .from(
            "[data-immersion-fade]",
            { y: 20, autoAlpha: 0, duration: 0.55, stagger: 0.1 },
            0.16,
          )
          .from(
            "[data-immersion-photo]",
            { scale: 0.94, y: 28, autoAlpha: 0, duration: 0.85 },
            0.2,
          );

        gsap.to("[data-orbit-outer]", {
          rotation: 360,
          duration: 64,
          repeat: -1,
          ease: "none",
        });

        gsap.to("[data-orbit-inner]", {
          rotation: -360,
          duration: 46,
          repeat: -1,
          ease: "none",
        });

        gsap.to("[data-immersion-photo] img", {
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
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
      id="university-immersion"
      className="university-immersion-section home-band-light"
      aria-labelledby="university-immersion-title"
    >
      {/* NiceCrate top curved notch bridge */}
      <div className="nc-dark-notch-bridge" aria-hidden="true">
        <svg
          className="nc-dark-notch-svg"
          viewBox="0 0 1440 92"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L1440,0 L1440,10 C1020,10 860,10 790,56 C760,76 742,88 720,88 C698,88 680,76 650,56 C580,10 420,10 0,10 Z"
            fill="#efefed"
          />
        </svg>
      </div>

      <div data-dark-badge className="nc-dark-center-badge" aria-hidden="true">
        <Sparkles size={22} className="text-[#ff5230]" />
      </div>

      {/* Concentric dashed orbital rings */}
      <div
        data-orbit-outer
        className="nc-orbit-ring nc-orbit-ring--outer"
        aria-hidden="true"
      />
      <div
        data-orbit-inner
        className="nc-orbit-ring nc-orbit-ring--inner"
        aria-hidden="true"
      />

      <div className="immersion-container relative z-10">
        <header className="immersion-intro">
          <div className="immersion-copy">
            <h2 id="university-immersion-title">
              Learn beyond the classroom.
              <span>Experience New Delhi.</span>
            </h2>
          </div>
          <div className="immersion-summary">
            <p data-immersion-fade className="immersion-description">
              Bring learning to life through hands-on experiences, fresh
              perspectives on pedagogy, fast-paced market sprints and cultural
              immersion in New Delhi.
            </p>
            <div data-immersion-fade>
              <InkButton
                href="https://www.interactup.in/immersion.html"
                variant="light"
              >
                Explore the program
              </InkButton>
            </div>
          </div>
        </header>
        <div data-immersion-photo className="immersion-image-wrap">
          <img
            src="/university-immersion-workshop.png"
            alt="Students collaborating around a table during a university immersion workshop"
            width="880"
            height="491"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
