import { Lightbulb } from "lucide-react";

const mindNutrientsBenefits = [
  "Refines rapid thought structuring under strict timers.",
  "Accelerates upskilling by teaching others what you learn.",
  "Builds lasting, zero-jealousy professional networks.",
] as const;

const inviteFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdMgxPpXSfm_bcM1-k07zxvt1ebTF9380SFG9hGs9sjRzjGEw/viewform";

export function MindNutrientsSection() {
  return (
    <section
      className="mind-nutrients-section"
      aria-labelledby="mind-nutrients-title"
    >
      <div className="mind-nutrients-container">
        <header className="mind-nutrients-header">
          <p className="mind-nutrients-eyebrow">Peer Intellectual Hub</p>
          <h2 id="mind-nutrients-title">
            Mind <span>Nutrients</span>
          </h2>
          <p>
            Weekly peer-sharing sessions where builders take turns teaching
            complex modern frameworks.
          </p>
        </header>

        <div className="mind-nutrients-grid">
          <article className="mind-nutrients-card">
            <h3>How Mind Nutrients Operates</h3>
            <p className="mind-nutrients-card-intro">
              Every week, groups of 6–7 student builders pick complex modern
              topics—operations, casing frameworks, startup models, and
              valuation—to study independently and then teach in 10 minutes.
            </p>
            <ul className="mind-nutrients-benefits">
              {mindNutrientsBenefits.map((benefit) => (
                <li key={benefit}>
                  <Lightbulb size={15} aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="mind-nutrients-card mind-nutrients-invite-card">
            <h3>Apply to Invite-Only Circle</h3>
            <p className="mind-nutrients-card-intro">
              To preserve high-quality sharing, batches are strictly invite
              only. Apply to the weekend active showcase to secure your
              invitation badge.
            </p>
            <a
              className="mind-nutrients-apply"
              href={inviteFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply for Invite Allocation
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
