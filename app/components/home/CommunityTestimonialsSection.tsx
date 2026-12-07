import { GraduationCap, Heart, Sparkles } from "lucide-react";

const testimonials = [
  {
    id: "arjun",
    icon: GraduationCap,
    quote:
      "In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.",
    name: "Arjun S.",
    role: "MBA Student, Class of 2026",
  },
  {
    id: "rhea",
    icon: Sparkles,
    quote:
      "Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.",
    name: "Rhea K.",
    role: "Undergraduate Leader, Delhi Chapter",
  },
  {
    id: "tanvi",
    icon: Heart,
    quote:
      "The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind me makes you unstoppable.",
    name: "Tanvi M.",
    role: "Core Committee Member",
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
          {testimonials.map(({ id, icon: Icon, quote, name, role }) => (
            <article
              className="community-testimonial"
              key={id}
              aria-labelledby={`community-testimonial-${id}`}
            >
              <div className="community-testimonial-author">
                <span className="community-testimonial-avatar" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <span>
                  <strong id={`community-testimonial-${id}`}>{name}</strong>
                  <small>{role}</small>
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
