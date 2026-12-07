const launchpadGuidelines = [
  {
    title: "MVP Testing",
    description:
      "Launch a functional, simple mockup of your business to the community.",
  },
  {
    title: "Co-Founder Matching",
    description:
      "Connect with CA, MBA, and tech minds who complement your operating strengths.",
  },
  {
    title: "Venture Pitching",
    description:
      "Share outlines and pitch files inside safe weekend showcases.",
  },
] as const;

const pitchDeckFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeScSZcuZVs191TnoDtgXVewBNt3OhssblJOaF_JRnWg0Ch0g/viewform";

export function StartupLaunchpadSection() {
  return (
    <section
      className="startup-launchpad-section"
      aria-labelledby="startup-launchpad-title"
    >
      <div className="startup-launchpad-container">
        <header className="startup-launchpad-header">
          <p className="startup-launchpad-eyebrow">Builders Launchpad</p>
          <h2 id="startup-launchpad-title">
            Startup <span>Launchpad</span>
          </h2>
          <p>
            Turn ideas into real execution. Co-create early-stage products and
            track operational checklists.
          </p>
        </header>

        <div className="startup-launchpad-grid">
          <article className="startup-launchpad-card">
            <h3>Startup Check-in Guidelines</h3>
            <p className="startup-launchpad-card-intro">
              Our weekly peer check-in session focuses on getting early
              feedback, resolving launch roadblocks, and building minimum
              viable products. Zero transactional card-swapping. Just peer
              ownership.
            </p>
            <dl className="startup-launchpad-guidelines">
              {launchpadGuidelines.map(({ title, description }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="startup-launchpad-card startup-launchpad-portal">
            <h3>Co-Founder Matching Portal</h3>
            <p className="startup-launchpad-card-intro">
              Submit your startup idea outline and list the operational skills
              you are seeking. Our system matches you directly with compatible
              builder profiles.
            </p>
            <a
              className="startup-launchpad-submit"
              href={pitchDeckFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Submit Pitch Deck
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
