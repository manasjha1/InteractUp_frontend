import type { Route } from "./+types/streak-arena";
import { ArrowLeft, Flame } from "lucide-react";
import { Navbar } from "../components/layout/Navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Streak Arena — InteractUp" },
    {
      name: "description",
      content:
        "Build a steady practice habit and celebrate your progress in Streak Arena.",
    },
  ];
}

export default function StreakArena() {
  return (
    <>
      <Navbar />
      <main className="streak-arena-page">
        <div className="streak-arena-container">
          <a className="circle-match-back-link" href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to InteractUp
          </a>

          <section
            className="streak-arena-content"
            aria-labelledby="streak-arena-title"
          >
            <div className="streak-arena-copy">
              <p className="booth-promo-eyebrow">
                <Flame size={15} aria-hidden="true" />
                STREAK ARENA
              </p>
              <h1 id="streak-arena-title">
                Make progress
                <span>one day at a time.</span>
              </h1>
              <p>
                Build consistency through small daily wins. Streak Arena is
                where you can keep your practice visible, celebrate milestones,
                and keep moving forward.
              </p>
            </div>

            <div className="booth-promo-visual streak-arena-page-visual">
              <img
                src="/streak-arena-preview.svg"
                alt="Streak Arena preview showing a seven-day streak and weekly activity"
                width="760"
                height="600"
              />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
