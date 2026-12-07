import { ArrowUpRight } from "lucide-react";

const pitchDeckFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeScSZcuZVs191TnoDtgXVewBNt3OhssblJOaF_JRnWg0Ch0g/viewform";

export function StartupLaunchpadSection() {
  return (
    <section
      className="launchpad-story-section launchpad-story-section-startup"
      aria-labelledby="startup-launchpad-title"
    >
      <div className="launchpad-story-container">
        <header className="launchpad-story-header">
          <div className="launchpad-story-copy">
            <h2 id="startup-launchpad-title">
              Startup Launchpad
              <span>turns ideas into action.</span>
            </h2>
            <p>
              Co-create early-stage products, find complementary co-founders,
              and track the operational steps that move an idea forward.
            </p>
          </div>
        </header>

        <div className="launchpad-story-grid">
          <article className="launchpad-story-card launchpad-story-card-light">
            <span className="launchpad-story-metric">01</span>
            <h3>MVP testing</h3>
            <p>
              Launch a functional, simple mockup of your business to the
              community and get early feedback.
            </p>
            <p className="launchpad-story-card-note">
              Weekly check-ins resolve roadblocks and keep the focus on peer
              ownership—not transactional card-swapping.
            </p>
          </article>

          <article className="launchpad-story-card launchpad-story-card-purple">
            <span className="launchpad-story-metric">02</span>
            <h3>Co-founder matching</h3>
            <p>
              Share your startup outline and the operational skills you need to
              find compatible builder profiles.
            </p>
            <p className="launchpad-story-card-note">
              Connect with CA, MBA, and tech minds who complement your
              strengths.
            </p>
          </article>

          <article className="launchpad-story-card launchpad-story-card-rose">
            <span className="launchpad-story-metric">03</span>
            <h3>Venture pitching</h3>
            <p>
              Share outlines and pitch files inside safe weekend showcases.
              Turn a promising idea into a clear next step.
            </p>
            <a
              className="launchpad-story-cta"
              href={pitchDeckFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Submit pitch deck
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
