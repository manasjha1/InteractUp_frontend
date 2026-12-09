import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  gsap,
  handleInkPointerMove,
  registerGsapPlugins,
  ScrollTrigger,
  SplitText,
} from "~/lib/gsap";
import { BentoGrid } from "../ui/bento-grid";

const inviteFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdMgxPpXSfm_bcM1-k07zxvt1ebTF9380SFG9hGs9sjRzjGEw/viewform";

export function MindNutrientsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    void ScrollTrigger;

    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector<HTMLElement>("#mind-nutrients-title");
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

        tl.from(
          split ? split.lines : "#mind-nutrients-title",
          { yPercent: 110, autoAlpha: 0, duration: 0.75, stagger: 0.08 },
          0,
        )
          .from(
            "[data-mind-sub]",
            { y: 18, autoAlpha: 0, duration: 0.55 },
            0.16,
          )
          .from(
            ".mind-nutrients-bento-card",
            { y: 30, autoAlpha: 0, duration: 0.65, stagger: 0.1 },
            0.22,
          );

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
      className="launchpad-story-section launchpad-story-section-mind mind-nutrients-section"
      aria-labelledby="mind-nutrients-title"
    >
      <div className="goodwill-foundations-container">
        <header className="goodwill-foundations-header">
          <h2 id="mind-nutrients-title">
            Mind Nutrients
            <span>make learning multiply.</span>
          </h2>
          <p data-mind-sub>
            Weekly peer-sharing sessions where builders study complex modern
            frameworks, then take turns teaching what they learn.
          </p>
        </header>

        <BentoGrid className="mind-nutrients-bento-grid">
          <article className="launchpad-story-card launchpad-story-card-light mind-nutrients-bento-card mind-nutrients-bento-card-groups">
            <p>
              Groups of 6–7 student builders choose modern topics like
              operations, casing frameworks, startup models, and valuation to
              study independently.
            </p>
            <h3>Small circles, big ideas.</h3>
          </article>

          <article className="launchpad-story-card launchpad-story-card-purple mind-nutrients-bento-card mind-nutrients-bento-card-teaching">
            <p>
              Each builder takes a turn teaching the group in a focused
              10-minute session.
            </p>
            <h3>Learn it. Teach it.</h3>
          </article>

          <article className="launchpad-story-card launchpad-story-card-rose mind-nutrients-bento-card mind-nutrients-bento-card-outcomes">
            <p>
              Sharpen thinking under strict timers, build skills by teaching
              others, and create lasting, zero-jealousy professional networks.
            </p>
            <h3>Grow together, without ego.</h3>
          </article>

          <article className="launchpad-story-card launchpad-story-card-light mind-nutrients-bento-card mind-nutrients-bento-card-invite">
            <p>
              Batches are invite-only to preserve high-quality sharing. Apply
              to the weekend active showcase to secure your invitation badge.
            </p>
            <div className="mind-nutrients-bento-footer">
              <h3>Join the circle.</h3>
              <a
                className="mind-nutrients-bento-cta nc-ink-btn min-h-0! p-0!"
                href={inviteFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply for invite allocation"
                data-cursor="Open"
                onMouseEnter={handleInkPointerMove}
                onMouseMove={handleInkPointerMove}
              >
                <span className="nc-ink-flood" aria-hidden="true" />
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
        </BentoGrid>
      </div>
    </section>
  );
}
