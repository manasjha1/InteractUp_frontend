import { ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Draggable,
  DrawSVGPlugin,
  Flip,
  gsap,
  InertiaPlugin,
  MorphSVGPlugin,
  prefersReducedMotion,
  registerGsapPlugins,
  ScrambleTextPlugin,
  ScrollTrigger,
  smoothScrollTo,
  SplitText,
  TextPlugin,
} from "~/lib/gsap";
import { HeroVisual } from "./HeroVisual";
import { InkButton } from "~/components/ui/InkButton";

const dialChapters = [
  {
    num: "01",
    tag: "CHAPTER 01 · FIND YOUR VOICE",
    title: "Start with one brave minute.",
    copy: "Step into a supportive space where first-time speakers turn hesitation into steady vocal presence.",
    morphD:
      "M12 2 C17.5 2 22 6.5 22 12 C22 17.5 17.5 22 12 22 C6.5 22 2 17.5 2 12 C2 6.5 6.5 2 12 2 Z",
  },
  {
    num: "02",
    tag: "CHAPTER 02 · SPEAKER BOOTH",
    title: "Practice spontaneous prompts.",
    copy: "Impromptu timers, live waveform pacing, and instant delivery feedback without rehearsed scripts.",
    morphD:
      "M12 2 L15 8.5 L22 9.3 L17 14 L18.3 21 L12 17.6 L5.7 21 L7 14 L2 9.3 L9 8.5 Z",
  },
  {
    num: "03",
    tag: "CHAPTER 03 · CIRCLE MATCH",
    title: "Find people who grow like you.",
    copy: "Match with curious peers, MBAs, undergrads, and builders who cheer for real progress.",
    morphD:
      "M4 12 C4 7.5 7.5 4 12 4 C16.5 4 20 7.5 20 12 C20 16.5 16.5 20 12 20 C7.5 20 4 16.5 4 12 Z",
  },
  {
    num: "04",
    tag: "CHAPTER 04 · STREAK ARENA",
    title: "Turn small wins into habits.",
    copy: "Show up daily, stack milestones with your circle, and build momentum that sticks.",
    morphD:
      "M12 2 C15 7 20 9 20 14.5 C20 19 16.5 22 12 22 C7.5 22 4 19 4 14.5 C4 10 8 7 12 2 Z",
  },
  {
    num: "05",
    tag: "CHAPTER 05 · GOODWILL FOUNDATIONS",
    title: "Fellowship without ego.",
    copy: "Fearless expression, non-transactional friendships, corporate edge, and a space to reset.",
    morphD:
      "M12 21 C6 16.5 3 12.8 3 8.8 C3 5.8 5.4 3.5 8.3 3.5 C10.1 3.5 11.4 4.4 12 5.6 C12.6 4.4 13.9 3.5 15.7 3.5 C18.6 3.5 21 5.8 21 8.8 C21 12.8 18 16.5 12 21 Z",
  },
  {
    num: "06",
    tag: "CHAPTER 06 · LAUNCHPAD & NUTRIENTS",
    title: "Learn it. Teach it. Build.",
    copy: "Test MVPs, match co-founders, and master frameworks by teaching small circles.",
    morphD:
      "M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z",
  },
  {
    num: "07",
    tag: "CHAPTER 07 · TAKE THE STAGE",
    title: "Leave national.",
    copy: "Carry the confidence from your first 30 seconds all the way to national showcases.",
    morphD:
      "M12 1.5 L14.4 9.2 L22.5 12 L14.4 14.8 L12 22.5 L9.6 14.8 L1.5 12 L9.6 9.2 Z",
  },
] as const;

export function HeroSection() {
  const stageRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const chapterTagRef = useRef<HTMLSpanElement>(null);
  const chapterTitleRef = useRef<HTMLHeadingElement>(null);
  const chapterCopyRef = useRef<HTMLParagraphElement>(null);
  const chapterMorphPathRef = useRef<SVGPathElement>(null);
  const capsuleRef = useRef<HTMLSpanElement>(null);
  const chapterDotRef = useRef<HTMLSpanElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [stepperVisible, setStepperVisible] = useState(false);
  const activeChapterRef = useRef(0);

  useEffect(() => {
    registerGsapPlugins();
    void DrawSVGPlugin;
    void MorphSVGPlugin;
    void ScrambleTextPlugin;
    void TextPlugin;
    void SplitText;
    void InertiaPlugin;

    const stage = stageRef.current;
    const sticky = stickyRef.current;
    if (!stage || !sticky) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Entrance animation with SplitText, ScrambleText, and DrawSVG
        const titleEl = sticky.querySelector<HTMLElement>("[data-hero-title]");
        const copyEl = sticky.querySelector<HTMLElement>("[data-hero-copy]");
        const eyebrowEl = sticky.querySelector<HTMLElement>("[data-hero-eyebrow]");

        const titleSplit = titleEl
          ? SplitText.create(titleEl, {
              type: "lines",
              mask: "lines",
              linesClass: "nc-split-line-mask",
            })
          : null;
        const copySplit = copyEl
          ? SplitText.create(copyEl, {
              type: "lines",
              mask: "lines",
              linesClass: "nc-split-line-mask",
            })
          : null;

        const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (eyebrowEl) {
          introTl.to(
            eyebrowEl,
            {
              duration: 0.75,
              scrambleText: {
                text: "INTERACTUP · SPEAKING & PERSONAL GROWTH",
                chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ· ",
                speed: 0.65,
              },
            },
            0,
          );
        }

        if (titleSplit) {
          introTl.from(
            titleSplit.lines,
            { yPercent: 110, autoAlpha: 0, duration: 0.85, stagger: 0.1 },
            0.12,
          );
        }

        if (copySplit) {
          introTl.from(
            copySplit.lines,
            { yPercent: 100, autoAlpha: 0, duration: 0.7, stagger: 0.08 },
            0.34,
          );
        }

        introTl.from(
          "[data-hero-actions] > *",
          { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.08 },
          0.48,
        );

        // DrawSVG on Hero Compass arcs, ticks, and needle
        introTl.from(
          ".hero-compass-outer, .hero-compass-inner, .hero-compass-needle, .hero-compass-marker",
          {
            drawSVG: "0%",
            duration: 1.15,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.2,
        );

        introTl.from(
          ".hero-doodle",
          {
            scale: 0.72,
            autoAlpha: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: "back.out(1.6)",
          },
          0.35,
        );

        // Continuous subtle float on stickers
        gsap.to(".hero-doodle-mic", {
          y: -10,
          rotation: -6,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".hero-doodle-bulb", {
          y: -12,
          rotation: 10,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Draggable + Inertia on Hero Stickers
        const draggables = Draggable.create(".hero-doodle-mic, .hero-doodle-bulb", {
          type: "x,y",
          bounds: sticky,
          edgeResistance: 0.65,
          inertia: true,
          onDragStart() {
            gsap.killTweensOf(this.target, "y,rotation");
          },
        });

        // 2. Desktop 440vh Sticky Dial Storytelling
        media.add("(min-width: 901px)", () => {
          const heroIntroGroup = sticky.querySelectorAll(
            ".hero-content, .hero-doodle, .nc-stamp-badge",
          );
          const dialWrap = sticky.querySelector<HTMLElement>("[data-hero-dial]");
          const compassSvg = sticky.querySelector<HTMLElement>("[data-hero-compass]");
          const chaptersLayer = sticky.querySelector<HTMLElement>(".nc-chapters-overlay");
          const stepperEl = sticky.querySelector<HTMLElement>(".nc-hero-stepper");

          if (!dialWrap || !compassSvg || !chaptersLayer || !stepperEl) return;

          const updateChapterUI = (idx: number) => {
            if (idx === activeChapterRef.current) return;
            activeChapterRef.current = idx;
            setActiveChapter(idx);
            const ch = dialChapters[idx];

            // Flip micro-pulse on the chapter dot when transitioning
            if (chapterDotRef.current) {
              const dotState = Flip.getState(chapterDotRef.current);
              chapterDotRef.current.style.backgroundColor =
                idx % 2 === 0 ? "#a574f4" : "#ff5230";
              Flip.from(dotState, { duration: 0.35, ease: "power2.out" });
            }

            if (chapterTagRef.current) {
              gsap.to(chapterTagRef.current, {
                duration: 0.45,
                scrambleText: {
                  text: ch.tag,
                  chars: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ· ",
                  speed: 0.75,
                },
              });
            }

            if (chapterTitleRef.current) {
              gsap.fromTo(
                chapterTitleRef.current,
                { y: 18, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.42, ease: "power3.out" },
              );
              gsap.to(chapterTitleRef.current, {
                duration: 0.38,
                text: { value: ch.title },
              });
            }

            if (chapterCopyRef.current) {
              gsap.to(chapterCopyRef.current, {
                duration: 0.35,
                text: { value: ch.copy },
              });
            }

            if (chapterMorphPathRef.current) {
              gsap.to(chapterMorphPathRef.current, {
                duration: 0.55,
                ease: "power2.inOut",
                morphSVG: ch.morphD,
              });
            }
          };

          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.65,
              onUpdate: (self) => {
                const p = self.progress;
                setStepperVisible(p > 0.15 && p < 0.96);

                if (p > 0.16) {
                  const normalized = Math.min(0.999, Math.max(0, (p - 0.18) / 0.74));
                  const nextIdx = Math.min(
                    dialChapters.length - 1,
                    Math.floor(normalized * dialChapters.length),
                  );
                  updateChapterUI(nextIdx);
                }
              },
            },
          });

          // Phase A: Hero clears & dial rotates 90deg to left edge (3 o'clock pointer)
          scrollTl
            .to(
              heroIntroGroup,
              {
                y: -52,
                autoAlpha: 0,
                duration: 0.2,
                ease: "power2.in",
              },
              0,
            )
            .to(
              dialWrap,
              {
                left: "12%",
                bottom: "50%",
                yPercent: 50,
                xPercent: -50,
                scale: 1.18,
                duration: 0.24,
                ease: "power2.inOut",
              },
              0.04,
            )
            .to(
              compassSvg,
              {
                rotation: 90,
                transformOrigin: "50% 50%",
                duration: 0.24,
                ease: "power2.inOut",
              },
              0.04,
            )
            .to(
              [chaptersLayer, stepperEl],
              {
                autoAlpha: 1,
                duration: 0.14,
                ease: "power2.out",
              },
              0.2,
            )
            // Phase B: Continuous dial rotation across chapters 01-07
            .to(
              compassSvg,
              {
                rotation: 270,
                duration: 0.68,
                ease: "none",
              },
              0.24,
            )
            // Phase C: Fade out cleanly at end of 440vh stage
            .to(
              [chaptersLayer, stepperEl, dialWrap],
              {
                autoAlpha: 0,
                y: -28,
                duration: 0.08,
                ease: "power1.in",
              },
              0.92,
            );
        });

        return () => {
          draggables.forEach((d) => d.kill());
          titleSplit?.revert();
          copySplit?.revert();
        };
      });
    }, stage);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  const jumpToChapter = (idx: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const totalScroll = stage.offsetHeight - window.innerHeight;
    const targetProgress = 0.2 + (idx / dialChapters.length) * 0.72;
    const targetY = stage.offsetTop + totalScroll * targetProgress;
    smoothScrollTo(targetY, 0, 0.95);
  };

  const currentChapter = dialChapters[activeChapter];
  const nextChapter = dialChapters[activeChapter + 1];

  return (
    <section ref={stageRef} id="hero" className="nc-hero-stage">
      <div ref={stickyRef} className="nc-hero-sticky">
        <div className="hero-shell inspecta-hero">
          <div className="hero-container">
            <div className="hero-panel">
              <div className="hero-content inspecta-hero-content">
                <p className="nc-hero-eyebrow" data-hero-eyebrow>
                  INTERACTUP <span aria-hidden="true">·</span> SPEAKING &amp;
                  PERSONAL GROWTH
                </p>

                <h1
                  data-hero-title
                  className="hero-title"
                  aria-label="Start nervous. Leave national."
                >
                  <span>
                    Start{" "}
                    <span
                      ref={capsuleRef}
                      data-hero-pill
                      className="hero-title-capsule"
                    >
                      nervous.
                    </span>
                  </span>
                  <span className="hero-title-line">
                    Leave <span className="hero-title-accent">national.</span>
                  </span>
                </h1>

                <p data-hero-copy className="hero-description">
                  Practise speaking, find your circle and build the confidence
                  to take your voice from your first 30-second speech to a
                  national stage.
                </p>

                <div data-hero-actions className="hero-actions">
                  <InkButton href="/booth" variant="dark">
                    Try the booth
                  </InkButton>
                  <InkButton href="/register" variant="outline">
                    Join free
                  </InkButton>
                </div>

                <button
                  type="button"
                  onClick={() => smoothScrollTo("#impact-growth", 12, 1.1)}
                  className="nc-hero-scroll-btn"
                  data-cursor="Open"
                >
                  <span>SCROLL</span>
                  <ChevronDown size={13} className="text-[#ff5230]" />
                </button>
              </div>

              <div
                data-hero-art
                data-hero-dial
                className="hero-art-wrap inspecta-compass-wrap"
              >
                <HeroVisual />
              </div>
            </div>
          </div>

          {/* NiceCrate-style rotating circular stamp badge */}
          <div className="nc-stamp-badge" aria-hidden="true">
            <svg className="nc-stamp-badge-rotator" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="56" fill="#000000" />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <defs>
                <path
                  id="nc-stamp-circle"
                  d="M60,60 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                />
              </defs>
              <text
                fill="#ffffff"
                fontSize="8.5"
                fontFamily="Geist Mono, monospace"
                letterSpacing="2.4"
              >
                <textPath href="#nc-stamp-circle">
                  SPEAK ★ CONNECT ★ GROW ★
                </textPath>
              </text>
              <path
                d="M60 46 L63.5 55.5 L73 59 L63.5 62.5 L60 72 L56.5 62.5 L47 59 L56.5 55.5 Z"
                fill="#ff5230"
              />
            </svg>
          </div>

          {/* Sticky Dial Storytelling Chapters Overlay */}
          <div className="nc-chapters-overlay" aria-hidden={!stepperVisible}>
            <div className="nc-chapters-content">
              <div className="nc-chapter-eyebrow">
                <span ref={chapterDotRef} className="nc-chapter-dot" />
                <span ref={chapterTagRef}>{currentChapter.tag}</span>
              </div>
              <h2 ref={chapterTitleRef} className="nc-chapter-title">
                {currentChapter.title}
              </h2>
              <p ref={chapterCopyRef} className="nc-chapter-copy">
                {currentChapter.copy}
              </p>
              <div className="nc-chapter-morph-badge">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    ref={chapterMorphPathRef}
                    d={currentChapter.morphD}
                    fill="#a574f4"
                  />
                </svg>
                <span>Stage {currentChapter.num} / 07</span>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Stepper Bar */}
          <div
            className={`nc-hero-stepper ${stepperVisible ? "is-active" : ""}`}
            aria-hidden={!stepperVisible}
          >
            <div className="nc-stepper-pills">
              {dialChapters.map((ch, idx) => (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`nc-stepper-pill ${
                    idx < activeChapter
                      ? "is-done"
                      : idx === activeChapter
                        ? "is-current"
                        : ""
                  }`}
                >
                  {ch.num}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                if (nextChapter) jumpToChapter(activeChapter + 1);
                else smoothScrollTo("#impact-growth", 12, 1.0);
              }}
              className="nc-stepper-next border-0 bg-transparent p-0 cursor-pointer"
            >
              {nextChapter
                ? `Up next → ${nextChapter.title}`
                : "The end → Explore pillars ↓"}
            </button>
          </div>

          {/* Original InteractUp Stickers (now Draggable + Inertia) */}
          <div
            className="hero-doodle hero-doodle-mic"
            data-cursor="Drag"
            aria-hidden="true"
          >
            <img
              className="hero-sticker-image"
              src="/hero-sticker.svg"
              alt=""
              draggable={false}
            />
            <Sparkles className="hero-doodle-spark" size={16} />
          </div>
          <div
            className="hero-doodle hero-doodle-bulb"
            data-cursor="Drag"
            aria-hidden="true"
          >
            <img
              className="w-60 h-40"
              src="/hero-bulb.svg"
              alt=""
              draggable={false}
            />
          </div>
          <div
            className="hero-doodle hero-doodle-left-spark"
            aria-hidden="true"
          >
            <img
              className="w-20 h-18 rotate-6"
              src="/hero-spark.svg"
              alt=""
              draggable={false}
            />
          </div>
          <div
            className="hero-doodle hero-doodle-right-spark"
            aria-hidden="true"
          >
            <img
              className="w-20 h-18 rotate-6"
              src="/hero-spark-orange.svg"
              alt=""
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
