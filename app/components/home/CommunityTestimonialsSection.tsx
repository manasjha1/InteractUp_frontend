import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Draggable,
  Flip,
  gsap,
  InertiaPlugin,
  registerGsapPlugins,
  ScrollTrigger,
  SplitText,
} from "~/lib/gsap";

const testimonials = [
  {
    id: "arjun",
    quote:
      "In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.",
    name: "Arjun S.",
    role: "MBA Student, Class of 2026",
    sample: false,
  },
  {
    id: "rhea",
    quote:
      "Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.",
    name: "Rhea K.",
    role: "Undergraduate Leader, Delhi Chapter",
    sample: false,
  },
  {
    id: "tanvi",
    quote:
      "The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind me makes you unstoppable.",
    name: "Tanvi M.",
    role: "Core Committee Member",
    sample: false,
  },
  {
    id: "megha",
    quote:
      "InteractUp has helped me bring people together, lead with empathy, and create a space where every voice feels welcome.",
    name: "Megha",
    role: "President",
    sample: false,
  },
  {
    id: "ananya",
    quote:
      "Being part of the core team has helped me grow in confidence while creating meaningful experiences for our community.",
    name: "Ananya",
    role: "Core Member",
    sample: false,
  },
] as const;

export function CommunityTestimonialsSection() {
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("grid");
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggableRef = useRef<Draggable | null>(null);

  useEffect(() => {
    registerGsapPlugins();
    void ScrollTrigger;
    void InertiaPlugin;

    const section = sectionRef.current;
    if (!section || section.closest(".home-page")) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = section.querySelector<HTMLElement>(
          "#community-testimonials-title",
        );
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
          split ? split.lines : "#community-testimonials-title",
          { yPercent: 110, autoAlpha: 0, duration: 0.75, stagger: 0.08 },
          0,
        ).from(
          "[data-testimonials-sub]",
          { y: 18, autoAlpha: 0, duration: 0.55 },
          0.16,
        );

        return () => split?.revert();
      });
    }, section);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  // Draggable + Inertia horizontal showcase with NiceCrate velocity skew
  useEffect(() => {
    if (sectionRef.current?.closest(".home-page")) return;
    if (viewMode !== "carousel") return;
    registerGsapPlugins();

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>(".community-testimonial"),
    );
    if (!cards.length) return;

    const skewTo = gsap.quickTo(cards, "skewX", {
      duration: 0.25,
      ease: "power2.out",
    });

    const getBounds = () => {
      const maxDrag = Math.min(0, viewport.clientWidth - track.scrollWidth - 24);
      return { minX: maxDrag, maxX: 0 };
    };

    const updateVelocityAndActive = (x: number, velocityX: number) => {
      const clampedSkew = Math.max(-6, Math.min(6, -velocityX * 0.004));
      skewTo(clampedSkew);

      const cardWidth = (cards[0]?.offsetWidth || 380) + 20;
      const idx = Math.max(
        0,
        Math.min(testimonials.length - 1, Math.round(-x / cardWidth)),
      );
      setActiveIdx(idx);
    };

    const [instance] = Draggable.create(track, {
      type: "x",
      bounds: getBounds(),
      edgeResistance: 0.65,
      inertia: true,
      onDrag() {
        const vx = InertiaPlugin.getVelocity(this.target, "x");
        updateVelocityAndActive(this.x, vx);
      },
      onThrowUpdate() {
        const vx = InertiaPlugin.getVelocity(this.target, "x");
        updateVelocityAndActive(this.x, vx);
      },
      onThrowComplete() {
        skewTo(0);
      },
      onDragEnd() {
        if (!this.tween) skewTo(0);
      },
    });

    draggableRef.current = instance;

    const onResize = () => {
      instance.applyBounds(getBounds());
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      instance.kill();
      draggableRef.current = null;
      gsap.set(track, { clearProps: "x" });
      gsap.set(cards, { clearProps: "skewX" });
    };
  }, [viewMode]);

  const slideTo = (idx: number) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const clamped = Math.max(0, Math.min(testimonials.length - 1, idx));
    const card = track.querySelector<HTMLElement>(".community-testimonial");
    const step = (card?.offsetWidth || 380) + 20;
    const minX = Math.min(0, viewport.clientWidth - track.scrollWidth - 24);
    const targetX = Math.max(minX, Math.min(0, -clamped * step));
    setActiveIdx(clamped);

    if (sectionRef.current?.closest(".home-page")) {
      track.style.transform = `translateX(${targetX}px)`;
      return;
    }

    gsap.to(track, {
      x: targetX,
      duration: 0.65,
      ease: "power3.out",
      onUpdate: () => draggableRef.current?.update(),
    });
  };

  const switchView = (next: "carousel" | "grid") => {
    if (next === viewMode) return;
    if (sectionRef.current?.closest(".home-page")) {
      setViewMode(next);
      return;
    }
    registerGsapPlugins();
    const container = containerRef.current;
    const state = container
      ? Flip.getState(container.querySelectorAll(".community-testimonial"))
      : null;

    setViewMode(next);

    requestAnimationFrame(() => {
      if (state) {
        Flip.from(state, {
          duration: 0.6,
          ease: "power3.inOut",
          stagger: 0.04,
        });
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      className="community-testimonials-section home-band-light"
      aria-labelledby="community-testimonials-title"
    >
      <div ref={containerRef} className="community-testimonials-container">
        <header className="community-testimonials-header">
          <h2 id="community-testimonials-title">
            Loved by students and
            <span>changemakers alike.</span>
          </h2>
          <p data-testimonials-sub>
            Hear how the InteractUp community is helping people build
            confidence, find support, and grow together.
          </p>
        </header>

        <div className="nc-carousel-controls">
          <div className="nc-view-toggle" role="tablist" aria-label="View layout">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "carousel"}
              onClick={() => switchView("carousel")}
              className={`nc-view-toggle-btn ${viewMode === "carousel" ? "is-active" : ""}`}
            >
              Drag Showcase
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "grid"}
              onClick={() => switchView("grid")}
              className={`nc-view-toggle-btn ${viewMode === "grid" ? "is-active" : ""}`}
            >
              Grid View
            </button>
          </div>

          {viewMode === "carousel" && (
            <div className="flex items-center gap-2">
              <span className="font-mono-nc text-xs text-[#6b6870] mr-2">
                0{activeIdx + 1} / 0{testimonials.length}
              </span>
              <button
                type="button"
                aria-label="Previous story"
                onClick={() => slideTo(activeIdx - 1)}
                className="grid h-9 w-9 place-items-center rounded-full border border-black/15 bg-white text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                aria-label="Next story"
                onClick={() => slideTo(activeIdx + 1)}
                className="grid h-9 w-9 place-items-center rounded-full border border-black/15 bg-white text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>

        {viewMode === "carousel" ? (
          <div
            ref={viewportRef}
            className="nc-carousel-viewport"
            data-cursor="Drag"
          >
            <div ref={trackRef} className="nc-carousel-track" data-cursor="Drag">
              {testimonials.map(({ id, quote, name, role }, idx) => (
                <article
                  className={`community-testimonial nc-carousel-card ${
                    idx === activeIdx ? "is-active" : ""
                  }`}
                  key={id}
                  data-flip-id={`testimonial-${id}`}
                  aria-labelledby={`community-testimonial-${id}`}
                >
                  <div className="community-testimonial-author">
                    <span
                      className="community-testimonial-avatar"
                      aria-hidden="true"
                    >
                      {name.trim().charAt(0).toUpperCase()}
                    </span>
                    <span>
                      <strong id={`community-testimonial-${id}`}>{name}</strong>
                      <small>{role}</small>
                    </span>
                  </div>
                  <blockquote>
                    <p>{quote}</p>
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="community-testimonials-grid">
            {testimonials.map(({ id, quote, name, role }) => (
              <article
                className="community-testimonial nc-carousel-card"
                key={id}
                data-flip-id={`testimonial-${id}`}
                aria-labelledby={`community-testimonial-${id}`}
              >
                <div className="community-testimonial-author">
                  <span
                    className="community-testimonial-avatar"
                    aria-hidden="true"
                  >
                    {name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span>
                    <strong id={`community-testimonial-${id}`}>{name}</strong>
                    <small>{role}</small>
                  </span>
                </div>
                <blockquote>
                  <p>{quote}</p>
                </blockquote>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
