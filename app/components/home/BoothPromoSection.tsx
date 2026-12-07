import { ArrowUpRight, Mic, Sparkles } from "lucide-react";

export function BoothPromoSection() {
  return (
    <section className="booth-promo-section" aria-labelledby="booth-promo-title">
      <div className="booth-promo-container">
        <div className="booth-promo-grid">
          <div className="booth-promo-copy">
            <p className="booth-promo-eyebrow">
              <Mic size={15} aria-hidden="true" />
              SPEAKING PRACTICE
            </p>
            <h2 id="booth-promo-title">
              Your next big idea starts with
              <span>one brave minute.</span>
            </h2>
            <p className="booth-promo-description">
              Step into the Speaker Booth for a spontaneous prompt, a timer
              that fits your practice, and instant feedback on your delivery.
            </p>
            <div className="booth-promo-actions">
              <a className="booth-promo-button booth-promo-button-primary" href="/booth">
                Try the booth
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="booth-promo-button booth-promo-button-secondary" href="/booth">
                <Sparkles size={16} aria-hidden="true" />
                Start a challenge
              </a>
            </div>
            <p className="booth-promo-note">
              Pick a prompt. Find your flow. Get a little better every time.
            </p>
          </div>

          <div className="booth-promo-visual">
            <img
              src="/speaker-booth-preview.svg"
              alt="Speaker Booth preview showing a speech prompt, countdown timer, waveform, and performance scorecard"
              width="760"
              height="600"
              loading="lazy"
            />
            <a className="booth-promo-visual-link" href="/booth">
              Open Speaker Booth
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
