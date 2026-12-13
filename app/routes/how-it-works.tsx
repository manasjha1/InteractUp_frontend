import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/how-it-works";
import { Navbar } from "../components/layout/Navbar";
import { useFirebaseAuth } from "../lib/useFirebaseAuth";

type Step = {
  number: string;
  title: string;
  description: string;
  illustration: 1 | 2 | 3 | 4;
  links: { label: string; href: string }[];
};

const steps: Step[] = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Join with email or Google. Sign in to save your profile, completed practice sessions, and progress as you explore.",
    illustration: 1,
    links: [
      { label: "Create a free account", href: "/register" },
      { label: "Sign in", href: "/login" },
    ],
  },
  {
    number: "02",
    title: "Practice in the Speaker Booth",
    description:
      "Choose a 30–120 second round, get a spontaneous prompt, and speak or type your transcript. Review estimated fluency, relevance, pace, and filler words.",
    illustration: 2,
    links: [{ label: "Try the Speaker Booth", href: "/booth" }],
  },
  {
    number: "03",
    title: "Find your circle",
    description:
      "Share your profile, what you want to grow, and your weekly availability. Circle Match recommends communities and next steps that fit your focus.",
    illustration: 3,
    links: [{ label: "Set your Circle Match preferences", href: "/circle-match" }],
  },
  {
    number: "04",
    title: "Build a steady rhythm",
    description:
      "Visit Streak Arena to follow your activity and practice streak. Your dashboard brings your saved practice totals and weekly progress together.",
    illustration: 4,
    links: [
      { label: "Open Streak Arena", href: "/streak-arena" },
      { label: "View your dashboard", href: "/dashboard" },
    ],
  },
];

function StepIllustration({ step }: { step: Step["illustration"] }) {
  if (step === 1) {
    return (
      <svg viewBox="0 0 240 180" fill="none" aria-hidden="true" focusable="false">
        <rect x="28" y="24" width="184" height="132" rx="18" fill="white" />
        <circle cx="82" cy="79" r="29" fill="#efe6fb" />
        <circle cx="82" cy="73" r="10" stroke="#171717" strokeWidth="3" />
        <path d="M62 104c3-12 11-18 20-18s17 6 20 18" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        <path d="M125 63h54M125 82h42M125 101h31" stroke="#b1aaa0" strokeWidth="4" strokeLinecap="round" />
        <circle cx="185" cy="43" r="17" fill="#ff5230" />
        <path d="m177 43 6 6 11-12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (step === 2) {
    return (
      <svg viewBox="0 0 240 180" fill="none" aria-hidden="true" focusable="false">
        <circle cx="120" cy="90" r="67" fill="white" />
        <rect x="103" y="49" width="34" height="61" rx="17" stroke="#171717" strokeWidth="4" />
        <path d="M91 91a29 29 0 0 0 58 0M120 120v18m-18 0h36" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
        <path d="M56 77v27m13-42v57m102-42v27m13-42v57" stroke="#a574f4" strokeWidth="5" strokeLinecap="round" />
        <circle cx="120" cy="151" r="5" fill="#ff5230" />
      </svg>
    );
  }

  if (step === 3) {
    return (
      <svg viewBox="0 0 240 180" fill="none" aria-hidden="true" focusable="false">
        <path d="m67 57 53 33 53-34M67 57l13 73 40-40 53 40 0-74M80 130l93-74" stroke="#b2a5c9" strokeWidth="3" strokeLinecap="round" />
        <circle cx="67" cy="57" r="20" fill="#efe6fb" />
        <circle cx="67" cy="53" r="6" stroke="#171717" strokeWidth="2.5" />
        <path d="M56 68c2-7 6-10 11-10s9 3 11 10" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="173" cy="56" r="19" fill="#ffded6" />
        <circle cx="80" cy="130" r="18" fill="#fff" stroke="#a574f4" strokeWidth="3" />
        <circle cx="173" cy="130" r="18" fill="#171717" />
        <path d="M173 121v18m-9-9h18" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="120" cy="90" r="24" fill="#a574f4" />
        <path d="M109 90h22m-11-11v22" stroke="white" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 180" fill="none" aria-hidden="true" focusable="false">
      <rect x="36" y="27" width="168" height="128" rx="17" fill="white" />
      <path d="M36 62h168" stroke="#e8e2ec" strokeWidth="3" />
      <path d="M66 20v16m108-16v16" stroke="#171717" strokeWidth="5" strokeLinecap="round" />
      <path d="M64 83h20m-20 22h20m-20 22h20" stroke="#d7d0de" strokeWidth="7" strokeLinecap="round" />
      <path d="m111 119 17 15 34-41" stroke="#a574f4" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="183" cy="50" r="17" fill="#ff5230" />
      <path d="m175 51 6 6 11-13" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "How InteractUp Works" },
    {
      name: "description",
      content:
        "Learn how to practice speaking, find a supportive circle, and track your growth with InteractUp.",
    },
  ];
}

export default function HowItWorks() {
  const { user, loading } = useFirebaseAuth();

  return (
    <>
      <Navbar />
      <main className="how-it-works-page">
        <div className="how-it-works-container">
          <section className="how-it-works-hero" aria-labelledby="how-it-works-title">
            <div className="how-it-works-hero-copy">
              <p className="how-it-works-eyebrow">YOUR INTERACTUP ROADMAP</p>
              <h1 id="how-it-works-title">
                Small steps.
                <span>Real growth.</span>
              </h1>
              <p>
                Practice speaking, find people who share your goals, and keep
                building confidence one step at a time.
              </p>
              <div className="how-it-works-hero-actions">
                {!loading && (
                  <Link
                    className="how-it-works-button how-it-works-button-light"
                    to={user ? "/dashboard" : "/register"}
                  >
                    {user ? "Dashboard" : "Join free"}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                )}
                <a className="how-it-works-text-link" href="#steps">
                  See the steps <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="how-it-works-hero-art">
              <svg viewBox="0 0 420 300" fill="none" aria-hidden="true" focusable="false">
                <circle cx="211" cy="148" r="105" stroke="white" strokeOpacity=".13" strokeWidth="1.5" />
                <circle cx="211" cy="148" r="72" stroke="white" strokeOpacity=".18" strokeDasharray="5 8" strokeWidth="1.5" />
                <path d="M75 186c42-71 91-107 145-107s99 32 126 95" stroke="#a574f4" strokeWidth="3" strokeLinecap="round" />
                <path d="m330 162 17 12-18 8" stroke="#a574f4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="78" cy="184" r="15" fill="#ff5230" />
                <circle cx="220" cy="81" r="13" fill="#a574f4" />
                <circle cx="346" cy="176" r="19" fill="white" />
                <path d="M338 176h16m-8-8v16" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
                <rect x="139" y="123" width="144" height="96" rx="18" fill="#1c1c1c" stroke="white" strokeOpacity=".16" />
                <path d="M161 153h71m-71 19h48" stroke="white" strokeOpacity=".48" strokeWidth="5" strokeLinecap="round" />
                <path d="m162 194 10 9 19-21" stroke="#ff5230" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="how-it-works-art-caption">SPEAK · CONNECT · GROW</span>
            </div>
          </section>

          <section id="steps" className="how-it-works-steps" aria-labelledby="how-it-works-steps-title">
            <header className="how-it-works-section-heading">
              <p className="how-it-works-eyebrow">A CLEAR PATH FORWARD</p>
              <h2 id="how-it-works-steps-title">Four steps to get moving.</h2>
              <p>Start wherever you are. You can explore at your own pace.</p>
            </header>

            <div className="how-it-works-grid">
              {steps.map((step) => (
                <article className="how-it-works-step-card" key={step.number}>
                  <div className={`how-it-works-step-art how-it-works-step-art-${step.number}`}>
                    <StepIllustration step={step.illustration} />
                    <span>{step.number}</span>
                  </div>
                  <div className="how-it-works-step-copy">
                    <p className="how-it-works-step-kicker">STEP {step.number}</p>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <div className="how-it-works-step-links">
                      {step.number === "01" ? (
                        loading ? null : user ? (
                          <Link to="/dashboard">
                            Dashboard <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        ) : (
                          step.links.map((link) => (
                            <Link to={link.href} key={link.href}>
                              {link.label} <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                          ))
                        )
                      ) : (
                        step.links.map((link) => (
                          <Link to={link.href} key={link.href}>
                            {link.label} <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        ))
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="how-it-works-next" aria-labelledby="how-it-works-next-title">
            <div>
              <p className="how-it-works-eyebrow">READY WHEN YOU ARE</p>
              <h2 id="how-it-works-next-title">Your next step can be a small one.</h2>
              <p>Start with one short speaking round and build from there.</p>
            </div>
            <Link className="how-it-works-button how-it-works-button-dark" to="/booth">
              Try the Speaker Booth <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
