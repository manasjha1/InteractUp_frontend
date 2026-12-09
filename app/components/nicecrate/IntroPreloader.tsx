import { useEffect, useRef, useState } from "react";
import {
  DrawSVGPlugin,
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  ScrambleTextPlugin,
  ScrollSmoother,
  TextPlugin,
} from "~/lib/gsap";

const preloaderSteps = [
  "(01/03) Find your voice",
  "(02/03) Build your circle",
  "(03/03) Take the stage",
];

export function IntroPreloader({ onComplete }: { onComplete?: () => void }) {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finish = () => {
    const root = rootRef.current;
    ScrollSmoother.get()?.paused(false);
    if (!root) {
      setDone(true);
      onComplete?.();
      return;
    }
    gsap.to(root, {
      autoAlpha: 0,
      yPercent: -6,
      duration: 0.45,
      ease: "power3.inOut",
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) {
      setDone(true);
      onComplete?.();
      return;
    }

    const alreadySeen = window.sessionStorage.getItem("interactup_intro_seen") === "1";
    if (alreadySeen) {
      setDone(true);
      onComplete?.();
      return;
    }

    registerGsapPlugins();
    void DrawSVGPlugin;
    void ScrambleTextPlugin;
    void TextPlugin;

    const root = rootRef.current;
    const rect = rectRef.current;
    const pct = pctRef.current;
    const step = stepRef.current;
    if (!root || !rect || !pct || !step) return;

    ScrollSmoother.get()?.paused(true);

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.sessionStorage.setItem("interactup_intro_seen", "1");
        finish();
      },
    });
    tlRef.current = tl;

    tl.fromTo(
      rect,
      { drawSVG: "0% 0%" },
      { drawSVG: "0% 100%", duration: 1.05, ease: "power2.inOut" },
      0,
    )
      .to(
        counter,
        {
          value: 100,
          duration: 1.05,
          ease: "power2.out",
          onUpdate: () => {
            pct.textContent = `${String(Math.round(counter.value)).padStart(3, "0")}%`;
          },
        },
        0,
      )
      .to(
        step,
        {
          duration: 0.35,
          text: { value: preloaderSteps[1] },
          scrambleText: { text: preloaderSteps[1], chars: "0123456789/()", speed: 0.8 },
        },
        0.32,
      )
      .to(
        step,
        {
          duration: 0.35,
          text: { value: preloaderSteps[2] },
          scrambleText: { text: preloaderSteps[2], chars: "0123456789/()", speed: 0.8 },
        },
        0.7,
      );

    return () => {
      tl.kill();
      ScrollSmoother.get()?.paused(false);
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="nc-preloader"
      onClick={() => {
        tlRef.current?.progress(1);
      }}
      role="status"
      aria-label="Loading InteractUp"
    >
      <div className="nc-preloader-box">
        <svg className="nc-preloader-frame" viewBox="0 0 440 220" preserveAspectRatio="none" aria-hidden="true">
          <rect
            ref={rectRef}
            x="2"
            y="2"
            width="436"
            height="216"
            rx="28"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
          />
        </svg>
        <p className="nc-preloader-kicker">INTERACTUP · SPEAKING &amp; PERSONAL GROWTH</p>
        <div ref={pctRef} className="nc-preloader-pct">
          000%
        </div>
        <div className="nc-preloader-step">
          <span className="nc-preloader-dot" aria-hidden="true" />
          <span ref={stepRef}>{preloaderSteps[0]}</span>
        </div>
      </div>
    </div>
  );
}
