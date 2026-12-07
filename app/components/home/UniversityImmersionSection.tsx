import {
  ArrowUpRight,
  BookOpen,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const immersionHighlights = [
  {
    title: "Experiential learning",
    description:
      "Learn by doing through hands-on activities, reflection and collaboration.",
    icon: Sparkles,
  },
  {
    title: "Pedagogy",
    description:
      "Explore how learning is designed, facilitated and made engaging.",
    icon: BookOpen,
  },
  {
    title: "Market sprints",
    description:
      "Turn observations into ideas through focused, team-based challenges.",
    icon: TrendingUp,
  },
  {
    title: "Cultural immersion",
    description:
      "Experience New Delhi's communities, perspectives and everyday context.",
    icon: MapPin,
  },
] as const;

export function UniversityImmersionSection() {
  return (
    <section
      className="university-immersion-section"
      aria-labelledby="university-immersion-title"
    >
      <div className="immersion-container">
        <div className="immersion-panel">
          <div className="immersion-copy">
            <p className="immersion-eyebrow">University Immersion Program</p>
            <p className="immersion-edition">
              <MapPin size={15} aria-hidden="true" />
              New Delhi Edition
            </p>
            <h2 id="university-immersion-title">
              Learn beyond the classroom.
              <span>Experience New Delhi.</span>
            </h2>
            <p className="immersion-description">
              Bring learning to life through hands-on experiences, fresh
              perspectives on pedagogy, fast-paced market sprints and cultural
              immersion in New Delhi.
            </p>
            <a
              className="immersion-link"
              href="https://www.interactup.in/immersion.html"
            >
              Explore the program
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <ul className="immersion-highlights" aria-label="Program highlights">
            {immersionHighlights.map(({ title, description, icon: Icon }) => (
              <li className="immersion-highlight" key={title}>
                <span className="immersion-highlight-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
