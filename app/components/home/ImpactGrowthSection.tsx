import { useEffect, useRef } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  Check,
  Mic2,
  TrendingUp,
  UserRound,
  UsersRound,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const impactHighlights = [
  { value: "14+", label: "Active initiatives" },
  { value: "100%", label: "Free community" },
  { value: "Peers", label: "A supportive network" },
  { value: "Practice", label: "Learning through experience" },
] as const;

const growthPillars = [
  {
    id: "voice",
    category: "CONFIDENCE & EXPRESSION",
    title: "Find Your Voice",
    description:
      "Build confidence through public speaking, impromptu challenges, fluency practice, debates and opportunities to express your ideas.",
    visual: "voice",
  },
  {
    id: "community",
    category: "COMMUNITY & CONNECTION",
    title: "Find Your People",
    description:
      "Connect with supportive peers, discover shared interests and become part of communities where people learn and grow together.",
    visual: "community",
  },
  {
    id: "growth",
    category: "PERSONAL & PROFESSIONAL DEVELOPMENT",
    title: "Keep Growing",
    description:
      "Develop practical soft skills, explore new interests, participate in collaborative learning and turn experiences into achievements.",
    visual: "growth",
  },
] as const;

const waveformHeights = [12, 19, 28, 17, 36, 24, 44, 30, 20, 38, 25, 16, 31, 22, 12];

function VoiceVisual() {
  return (
    <div className="pillar-visual pillar-visual-voice" aria-hidden="true">
      <div className="voice-orbit" />
      <div className="voice-mic">
        <Mic2 size={22} strokeWidth={1.8} />
      </div>
      <div className="voice-wave">
        {waveformHeights.map((height, index) => (
          <span key={index} style={{ height }} />
        ))}
      </div>
      <span className="voice-caption">YOUR VOICE MATTERS</span>
    </div>
  );
}

function CommunityVisual() {
  return (
    <div className="pillar-visual pillar-visual-community" aria-hidden="true">
      <svg
        className="community-connections"
        viewBox="0 0 320 170"
        fill="none"
        aria-hidden="true"
      >
        <path d="M64 45 150 82 252 42M64 45l86 82 102-85M150 82l102-40" />
      </svg>
      <span className="community-node community-node-one">
        <UserRound size={17} />
      </span>
      <span className="community-node community-node-two">
        <UserRound size={17} />
      </span>
      <span className="community-node community-node-three">
        <UserRound size={17} />
      </span>
      <span className="community-node community-node-four">
        <UserRound size={17} />
      </span>
      <span className="community-hub">
        <UsersRound size={17} />
        <span>grow together</span>
      </span>
    </div>
  );
}

function GrowthVisual() {
  return (
    <div className="pillar-visual pillar-visual-growth" aria-hidden="true">
      <div className="growth-journey">
        <div className="growth-journey-heading">
          <span>SMALL STEPS, REAL GROWTH</span>
          <TrendingUp size={17} strokeWidth={1.8} />
        </div>
        <div className="growth-journey-line">
          <span />
        </div>
        <div className="growth-steps">
          <div className="growth-step">
            <span className="growth-step-marker is-complete">
              <Check size={13} strokeWidth={2.5} />
            </span>
            <span>Practice</span>
          </div>
          <div className="growth-step">
            <span className="growth-step-marker is-current" />
            <span>Reflect</span>
          </div>
          <div className="growth-step">
            <span className="growth-step-marker" />
            <span>Grow</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PillarVisual({ visual }: { visual: (typeof growthPillars)[number]["visual"] }) {
  if (visual === "voice") return <VoiceVisual />;
  if (visual === "community") return <CommunityVisual />;
  return <GrowthVisual />;
}

export function ImpactGrowthSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
          defaults: { ease: "power2.out" },
        });

        timeline
          .from("[data-impact-eyebrow]", { y: 8, duration: 0.35 })
          .from("[data-impact-heading]", { y: 18, duration: 0.6 }, "-=0.1")
          .from("[data-impact-description]", { y: 14, duration: 0.5 }, "-=0.28")
          .from(
            "[data-impact-stat]",
            { y: 12, duration: 0.42, stagger: 0.08 },
            "-=0.14",
          )
          .from(
            "[data-growth-card-reveal]",
            { y: 18, duration: 0.55, stagger: 0.12 },
            "-=0.1",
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
      id="impact-growth"
      className="impact-section"
      aria-labelledby="impact-growth-title"
    >
      <div className="impact-container">
        <div className="impact-intro">
          <div className="impact-intro-heading">
            <p className="impact-eyebrow" data-impact-eyebrow>
              OUR GROWTH PROMISE
            </p>
            <h2 id="impact-growth-title" className="impact-title" data-impact-heading>
              Growth is better when we grow{" "}
              <span className="impact-title-accent">together.</span>
            </h2>
          </div>
          <p className="impact-description" data-impact-description>
            InteractUp brings ambitious minds together to build confidence,
            develop practical skills and create meaningful relationships through
            shared experiences.
          </p>
        </div>



        <MotionConfig reducedMotion="user">
          <div className="growth-cards my-10">
            {growthPillars.map((pillar) => (
              <div
                className="growth-card-reveal"
                data-growth-card-reveal
                key={pillar.id}
              >
                <motion.article
                  aria-labelledby={`growth-pillar-${pillar.id}`}
                  className="growth-card"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <PillarVisual visual={pillar.visual} />
                  <div className="growth-card-copy">
                    <p className="growth-card-category">{pillar.category}</p>
                    <h3 id={`growth-pillar-${pillar.id}`}>{pillar.title}</h3>
                    <p className="growth-card-description">{pillar.description}</p>
                  </div>
                </motion.article>
              </div>
            ))}
          </div>
        </MotionConfig>
        <ul className="impact-highlights border-y border-border w-full" aria-label="InteractUp highlights">
          {impactHighlights.map((highlight) => (
            <li className="impact-highlight" data-impact-stat key={highlight.value}>
              <span className="impact-highlight-value ">{highlight.value}</span>
              <span className="impact-highlight-label">{highlight.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
