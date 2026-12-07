import { ArrowUpRight, CircleUserRound, Sparkles, UsersRound } from "lucide-react";

export function CircleMatchPromoSection() {
  return (
    <section
      className="circle-promo-section"
      aria-labelledby="circle-promo-title"
    >
      <div className="booth-promo-container">
        <div className="circle-promo-grid">
          <div className="booth-promo-visual circle-promo-art">
            <div className="circle-promo-visual" aria-hidden="true">
              <div className="circle-promo-visual-heading">
                <span>GROW BETTER, TOGETHER</span>
                <Sparkles size={16} />
              </div>
              <div className="circle-promo-network">
                <svg viewBox="0 0 420 230" fill="none">
                  <path d="M92 52 207 112 327 55M92 52l115 60 17 89M327 55 224 201M92 52l17 149 98-89M327 55l-103 57" />
                </svg>
                <span className="circle-promo-avatar circle-promo-avatar-one">
                  <img src="/community-avatars/avatar-1.png" alt="" />
                </span>
                <span className="circle-promo-avatar circle-promo-avatar-two">
                  <img src="/community-avatars/avatar-2.png" alt="" />
                </span>
                <span className="circle-promo-avatar circle-promo-avatar-three">
                  <img src="/community-avatars/avatar-3.png" alt="" />
                </span>
                <span className="circle-promo-avatar circle-promo-avatar-four">
                  <img src="/community-avatars/avatar-4.png" alt="" />
                </span>
                <span className="circle-promo-hub">
                  <CircleUserRound size={21} />
                </span>
              </div>
              <div className="circle-promo-tags">
                <span>Shared goals</span>
                <span>Supportive peers</span>
                <span>Room to grow</span>
              </div>
            </div>
          </div>

          <div className="booth-promo-copy circle-match-copy">
            <p className="booth-promo-eyebrow">
              <UsersRound size={15} aria-hidden="true" />
              CIRCLE MATCH
            </p>
            <h2 id="circle-promo-title">
              Find people who
              <span className="pb-5">grow like you.</span>
            </h2>
            <p className="booth-promo-description">
              Share your current profile, your upskilling priority, and how
              often you want to take part. Start building a circle around what
              matters to you.
            </p>
            <a
              className="booth-promo-button booth-promo-button-primary"
              href="/circle-match"
            >
              Build my circle profile
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
