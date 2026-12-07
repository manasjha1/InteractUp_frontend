const testimonials = [
  {
    id: "arjun",
    quote:
      "In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.",
    name: "Arjun S.",
    role: "MBA Student, Class of 2026",
    sample: false,
  },
  {
    id: "rhea",
    quote:
      "Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.",
    name: "Rhea K.",
    role: "Undergraduate Leader, Delhi Chapter",
    sample: false,
  },
  {
    id: "tanvi",
    quote:
      "The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind me makes you unstoppable.",
    name: "Tanvi M.",
    role: "Core Committee Member",
    sample: false,
  },
  {
    id: "megha",
    quote:
      "InteractUp has helped me bring people together, lead with empathy, and create a space where every voice feels welcome.",
    name: "Megha",
    role: "President",
    sample: false,
  },
  {
    id: "ananya",
    quote:
      "Being part of the core team has helped me grow in confidence while creating meaningful experiences for our community.",
    name: "Ananya",
    role: "Core Member",
    sample: false,
  },
] as const;

export function CommunityTestimonialsSection() {
  return (
    <section
      className="community-testimonials-section"
      aria-labelledby="community-testimonials-title"
    >
      <div className="community-testimonials-container">
        <header className="community-testimonials-header">
          <h2 id="community-testimonials-title">
            Loved by students and
            <span>changemakers alike.</span>
          </h2>
          <p>
            Hear how the InteractUp community is helping people build
            confidence, find support, and grow together.
          </p>
        </header>

        <div className="community-testimonials-grid">
          {testimonials.map(({ id, quote, name, role, sample }) => (
            <article
              className="community-testimonial"
              key={id}
              aria-labelledby={`community-testimonial-${id}`}
            >
              <div className="community-testimonial-author">
                <span
                  className="community-testimonial-avatar"
                  aria-hidden="true"
                >
                  {name.trim().charAt(0).toUpperCase()}
                </span>
                <span>
                  <strong id={`community-testimonial-${id}`}>{name}</strong>
                  <small>{role}</small>
                  {sample && (
                    <small className="community-testimonial-sample">
                      Sample quote
                    </small>
                  )}
                </span>
              </div>
              <blockquote>
                <p>{quote}</p>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
