import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import {
  WheelCarousel,
  type WheelCarouselItem,
  type WheelCarouselRef,
} from "~/components/wheel-carousel";
import { InkButton } from "~/components/ui/InkButton";

interface StageCarouselItem extends WheelCarouselItem {
  num: string;
  href?: string;
}

const wheelStages: StageCarouselItem[] = [
  {
    id: "find-your-voice",
    num: "01",
    category: "01 · CONFIDENCE",
    label: "Find Your Voice",
    description:
      "Step into a supportive space where first-time speakers turn hesitation into steady vocal presence.",
  },
  {
    id: "speaker-booth",
    num: "02",
    category: "02 · SPEAKING PRACTICE",
    label: "Speaker Booth",
    description:
      "Impromptu timers, live waveform pacing, and instant delivery feedback without rehearsed scripts.",
    image: "/speaker-booth-preview.svg",
    href: "/booth",
  },
  {
    id: "circle-match",
    num: "03",
    category: "03 · CIRCLE MATCH",
    label: "Circle Match",
    description:
      "Match with curious peers, MBAs, undergrads, and builders who cheer for real progress.",
    image: "/community-avatars/avatar-1.png",
    href: "/circle-match",
  },
  {
    id: "streak-arena",
    num: "04",
    category: "04 · STREAK ARENA",
    label: "Streak Arena",
    description:
      "Show up daily, stack milestones with your circle, and build momentum that sticks.",
    image: "/streak-arena-preview.svg",
    href: "/streak-arena",
  },
  {
    id: "goodwill-foundations",
    num: "05",
    category: "05 · GOODWILL",
    label: "Goodwill Foundations",
    description:
      "Fearless expression, non-transactional friendships, corporate edge, and a space to reset.",
  },
  {
    id: "launchpad-nutrients",
    num: "06",
    category: "06 · LAUNCHPAD",
    label: "Launchpad & Nutrients",
    description:
      "Test MVPs, match co-founders, and master frameworks by teaching small circles.",
  },
  {
    id: "take-the-stage",
    num: "07",
    category: "07 · SHOWCASE",
    label: "Take The Stage",
    description:
      "Carry the confidence from your first 30 seconds all the way to national showcases.",
  },
];

export function StagesWheelSection() {
  const navigate = useNavigate();
  const carouselRef = useRef<WheelCarouselRef>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStage = wheelStages[activeIndex] ?? wheelStages[0];

  const handleItemClick = (item: WheelCarouselItem, index: number) => {
    const stageItem = item as StageCarouselItem;
    if (index === activeIndex && stageItem.href) {
      navigate(stageItem.href);
    }
  };

  return (
    <section
      id="stages-wheel"
      className="nc-wheel-section"
      aria-label="InteractUp journey wheel"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="m-0 font-mono-nc text-[11px] uppercase tracking-[0.14em] text-[#666663]">
              INTERACTUP EXPERIENCES · 01 — 07
            </p>
            <h2 className="mt-2 mb-0 font-display-nc text-3xl sm:text-5xl font-normal tracking-tight text-black">
              Pick a space, build momentum.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => carouselRef.current?.prev()}
              aria-label="Previous stage"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-white/80 text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
            >
              <ChevronUp size={18} />
            </button>
            <button
              type="button"
              onClick={() => carouselRef.current?.next()}
              aria-label="Next stage"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-white/80 text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
            >
              <ChevronDown size={18} />
            </button>
          </div>
        </div>

        <div className="nc-wheel-frame">
          <WheelCarousel
            ref={carouselRef}
            items={wheelStages}
            mode="light"
            photoSide="left"
            photoWidth={46}
            photoAspect="4/3"
            contentWidth={980}
            wheelWidth={360}
            gap={44}
            photoRadius={20}
            radius={320}
            spacing={15}
            visibleItems={5}
            apexInset={14}
            itemFont={{
              fontSize: "24px",
              fontWeight: 600,
              letterSpacing: "-0.025em",
              lineHeight: "1.15em",
              fontFamily:
                '"Inter Variable", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
            }}
            showMarker={true}
            markerSize={18}
            markerGap={14}
            edgeFade={true}
            edgeFadeSize={24}
            wheelRequiresFocus={true}
            onItemChange={(_, idx) => setActiveIndex(idx)}
            onItemClick={handleItemClick}
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            {wheelStages.map((stage, idx) => (
              <button
                key={stage.num}
                type="button"
                onClick={() => carouselRef.current?.scrollToIndex(idx)}
                className={`nc-stepper-pill ${
                  idx === activeIndex ? "is-current" : ""
                }`}
              >
                {stage.num}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="m-0 max-w-md text-sm text-[#4a4a47]">
              {activeStage.description}
            </p>
            {activeStage.href && (
              <InkButton
                href={activeStage.href}
                variant="dark"
                icon={<ArrowUpRight size={15} aria-hidden="true" />}
              >
                Open {activeStage.label}
              </InkButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
