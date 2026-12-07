import { ArrowUpRight } from "lucide-react";
import { BentoGrid } from "../ui/bento-grid";

const inviteFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdMgxPpXSfm_bcM1-k07zxvt1ebTF9380SFG9hGs9sjRzjGEw/viewform";

export function MindNutrientsSection() {
  return (
    <section
      className="launchpad-story-section launchpad-story-section-mind mind-nutrients-section"
      aria-labelledby="mind-nutrients-title"
    >
      <div className="launchpad-story-container">
        <header className="mind-nutrients-header">
          <div className="launchpad-story-copy">
            <h2 id="mind-nutrients-title">
              Mind Nutrients
              <span>make learning multiply.</span>
            </h2>
            <p>
              Weekly peer-sharing sessions where builders study complex modern
              frameworks, then take turns teaching what they learn.
            </p>
          </div>
        </header>

        <BentoGrid className="mind-nutrients-bento-grid">
          <article className="launchpad-story-card launchpad-story-card-light mind-nutrients-bento-card mind-nutrients-bento-card-groups">
            <p>
              Groups of 6–7 student builders choose modern topics like
              operations, casing frameworks, startup models, and valuation to
              study independently.
            </p>
            <h3>Small circles, big ideas.</h3>
          </article>

          <article className="launchpad-story-card launchpad-story-card-purple mind-nutrients-bento-card mind-nutrients-bento-card-teaching">
            <p>
              Each builder takes a turn teaching the group in a focused
              10-minute session.
            </p>
            <h3>Learn it. Teach it.</h3>
          </article>

          <article className="launchpad-story-card launchpad-story-card-rose mind-nutrients-bento-card mind-nutrients-bento-card-outcomes">
            <p>
              Sharpen thinking under strict timers, build skills by teaching
              others, and create lasting, zero-jealousy professional networks.
            </p>
            <h3>Grow together, without ego.</h3>
          </article>

          <article className="launchpad-story-card launchpad-story-card-light mind-nutrients-bento-card mind-nutrients-bento-card-invite">
            <p>
              Batches are invite-only to preserve high-quality sharing. Apply
              to the weekend active showcase to secure your invitation badge.
            </p>
            <div className="mind-nutrients-bento-footer">
              <h3>Join the circle.</h3>
              <a
                className="mind-nutrients-bento-cta"
                href={inviteFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply for invite allocation"
              >
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </article>
        </BentoGrid>
      </div>
    </section>
  );
}
