import {
  BriefcaseBusiness,
  Handshake,
  Heart,
  Mic2,
  type LucideIcon,
} from "lucide-react";
import { BentoGrid } from "../ui/bento-grid";

const foundations: {
  id: string;
  icon: LucideIcon;
  visualLabel: string;
  title: string;
  description: string;
}[] = [
    {
      id: "expression",
      icon: Mic2,
      visualLabel: "YOUR VOICE MATTERS",
      title: "Fearless Impromptu Expression",
      description:
        "We throw away rehearsed scripts. Members practice spontaneous 2-minute table topics with instant, loving feedback, making fear of the stage vanish forever.",
    },
    {
      id: "fellowship",
      icon: Handshake,
      visualLabel: "PEERS, NOT COMPETITION",
      title: "Non-Transactional Fellowship",
      description:
        "No corporate pretenses or resume bragging. First-year undergrads connect as genuine peers with top-tier MBA scholars and startup builders.",
    },
    {
      id: "career",
      icon: BriefcaseBusiness,
      visualLabel: "READY FOR WHAT'S NEXT",
      title: "Placement & Corporate Edge",
      description:
        "Members master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling that wins dream placements.",
    },
    {
      id: "wellness",
      icon: Heart,
      visualLabel: "A SPACE TO RESET",
      title: "Mental Wellness & Sanctuary",
      description:
        "Academic burnout and social isolation are real. Our weekly curated wellness mixers offer an empathetic space to de-stress and be heard.",
    },
  ];

export function GoodwillFoundationsSection() {
  return (
    <section
      className="goodwill-foundations-section"
      aria-labelledby="goodwill-foundations-title"
    >
      <div className="goodwill-foundations-container">
        <header className="goodwill-foundations-header">
          <h2 id="goodwill-foundations-title">
            The Goodwill Foundations
            of <span> InteractUp</span>
          </h2>
          <p>
            A community built on fearless expression, genuine fellowship,
            practical growth, and the space to feel supported.
          </p>
        </header>

        <BentoGrid className="goodwill-foundations-grid">
          {foundations.map(
            ({ id, icon: Icon, visualLabel, title, description }) => (
              <article
                className={`goodwill-foundation-card goodwill-foundation-card-${id}`}
                key={id}
                aria-labelledby={`goodwill-foundation-${id}`}
              >
                <div className="goodwill-foundation-art" aria-hidden="true">
                  <span className="goodwill-foundation-art-glow" />
                  <span className="goodwill-foundation-art-icon">
                    <Icon size={42} strokeWidth={1.6} />
                  </span>
                  <span className="goodwill-foundation-art-label">
                    {visualLabel}
                  </span>
                </div>
                <div className="goodwill-foundation-copy">
                  <h3 id={`goodwill-foundation-${id}`}>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ),
          )}
        </BentoGrid>
      </div>
    </section>
  );
}
