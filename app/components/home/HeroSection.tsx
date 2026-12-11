import { Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  Draggable,
  gsap,
  InertiaPlugin,
  registerGsapPlugins,
  ScrambleTextPlugin,
  SplitText,
} from "~/lib/gsap";
import { InkButton } from "~/components/ui/InkButton";
import { Link } from "react-router";

export function HeroSection() {
  const stageRef = useRef<HTMLElement>(null);
  const capsuleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    void ScrambleTextPlugin;
    void SplitText;
    void InertiaPlugin;

    const stage = stageRef.current;
    if (!stage || stage.closest(".home-page")) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const titleEl = stage.querySelector<HTMLElement>("[data-hero-title]");
        const copyEl = stage.querySelector<HTMLElement>("[data-hero-copy]");
        const eyebrowEl = stage.querySelector<HTMLElement>(
          "[data-hero-eyebrow]",
        );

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

        // const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // if (eyebrowEl) {
        //   introTl.to(
        //     eyebrowEl,
        //     {
        //       duration: 0.75,
        //       scrambleText: {
        //         text: "INTERACTUP · SPEAKING & PERSONAL GROWTH",
        //         chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ· ",
        //         speed: 0.65,
        //       },
        //     },
        //     0,
        //   );
        // }

        // if (titleSplit) {
        //   introTl.from(
        //     titleSplit.lines,
        //     { yPercent: 110, autoAlpha: 0, duration: 0.85, stagger: 0.1 },
        //     0.12,
        //   );
        // }

        // if (copySplit) {
        //   introTl.from(
        //     copySplit.lines,
        //     { yPercent: 100, autoAlpha: 0, duration: 0.7, stagger: 0.08 },
        //     0.34,
        //   );
        // }

        // introTl.from(
        //   "[data-hero-actions] > *",
        //   { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.08 },
        //   0.48,
        // );

        // introTl.from(
        //   ".hero-doodle",
        //   {
        //     scale: 0.72,
        //     autoAlpha: 0,
        //     duration: 0.75,
        //     stagger: 0.09,
        //     ease: "back.out(1.6)",
        //   },
        //   0.35,
        // );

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

        const draggables = Draggable.create(
          ".hero-doodle-mic, .hero-doodle-bulb",
          {
            type: "x,y",
            bounds: stage,
            edgeResistance: 0.65,
            inertia: true,
            onDragStart() {
              gsap.killTweensOf(this.target, "y,rotation");
            },
          },
        );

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

  return (
    <section ref={stageRef} id="hero" className="nc-hero-stage home-band-light">
      <div className="nc-hero-sticky">
        <div className="hero-shell inspecta-hero">
          <div className="hero-container">
            <div className="hero-panel">
              <div className="hero-content inspecta-hero-content">
                <p
                  className="text-xs text-gray-400 font-mono font-medium mx-auto mb-5"
                  data-hero-eyebrow
                >
                  INTERACTUP <span aria-hidden="true">·</span> SPEAKING &amp;
                  PERSONAL GROWTH
                </p>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-inter-tight text-center">
                  Start
                  <span
                    ref={capsuleRef}
                    className="bg-purple-500 text-white rounded-full px-6 mx-2"
                  >
                    nervous
                  </span>
                </h1>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-inter-tight">
                  Leave <span className="text-orange-500">national</span>.
                </h1>

                <p data-hero-copy className="hero-description">
                  Practise speaking, find your circle and build the confidence
                  to take your voice from your first 30-second speech to a
                  national stage.
                </p>

                <div data-hero-actions className="hero-actions">
                  <Link to="/booth">
                    <InkButton variant="dark">
                      Try the booth
                    </InkButton>
                  </Link>
                  <Link to="/register">
                    <InkButton variant="light">
                      Join free
                    </InkButton>
                  </Link>
                </div>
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

          {/* Original InteractUp Stickers (Draggable + Inertia) */}
          <div
            className="hero-doodle hero-doodle-mic"
            data-cursor="Drag"
            aria-hidden="true"
          >
            <img
              className="hero-sticker-image"
              src="/hero-sticker.svg"
              alt="display-svg"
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
