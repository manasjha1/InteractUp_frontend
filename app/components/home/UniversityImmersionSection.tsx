import { ArrowUpRight } from "lucide-react";

export function UniversityImmersionSection() {
  return (
    <section
      className="university-immersion-section"
      aria-labelledby="university-immersion-title"
    >
      <div className="immersion-container">
        <header className="immersion-intro">
          <div className="immersion-copy">
            <h2 id="university-immersion-title">
              Learn beyond the classroom.
              <span>Experience New Delhi.</span>
            </h2>
          </div>
          <div className="immersion-summary">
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
        </header>
        <div className="immersion-image-wrap">
          <img
            src="/university-immersion-workshop.png"
            alt="Students collaborating around a table during a university immersion workshop"
            width="880"
            height="491"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
