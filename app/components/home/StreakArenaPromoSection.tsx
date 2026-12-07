import { ArrowUpRight, Flame } from "lucide-react";

export function StreakArenaPromoSection() {
  return (
    <section
      className="booth-promo-section streak-arena-promo-section"
      aria-labelledby="streak-arena-promo-title"
    >
      <div className="booth-promo-container">
        <div className="booth-promo-grid">
          <div className="booth-promo-copy">
            <p className="booth-promo-eyebrow">
              <Flame size={15} aria-hidden="true" />
              STREAK ARENA
            </p>
            <h2 id="streak-arena-promo-title">
              Small wins make
              <span className="pb-4">lasting streaks.</span>
            </h2>
            <p className="booth-promo-description">
              Turn steady effort into a habit. Track your daily progress,
              celebrate each milestone, and keep your momentum going in Streak
              Arena.
            </p>
            <a
              className="booth-promo-button booth-promo-button-primary"
              href="/streak-arena"
            >
              Enter Streak Arena
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="booth-promo-visual streak-arena-promo-visual">
            <img
              src="/streak-arena-preview.svg"
              alt="Streak Arena preview showing a seven-day streak and weekly activity"
              width="760"
              height="600"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
