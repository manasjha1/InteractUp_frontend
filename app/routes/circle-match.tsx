import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import type { Route } from "./+types/circle-match";
import { ArrowLeft, ArrowRight, CircleUserRound } from "lucide-react";
import { Navbar } from "../components/layout/Navbar";
import { getCircleMatch, getFirebaseErrorMessage, saveCircleMatch } from "../lib/firebase";
import { useFirebaseAuth } from "../lib/useFirebaseAuth";

type AnswerKey = "profile" | "priority" | "commitment";

type Question = {
  id: AnswerKey;
  title: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: "profile",
    title: "What is your current profile?",
    options: [
      "College / University Student",
      "MBA Student, CA, or Finance Professional",
      "Early Stage Founder or Entrepreneur",
      "General Corporate Working Professional",
      "Creative Writer, Actor, or Artist",
    ],
  },
  {
    id: "priority",
    title: "What is your highest upskilling priority?",
    options: [
      "Impromptu Speaking, Stage Fear & Fluency",
      "Personal Branding & LinkedIn Networks",
      "Mental Wellness, Support & True Friends",
      "Corporate Casing, Excel & Valuation Modelling",
      "Pitching Startups & Raising Venture Funding",
    ],
  },
  {
    id: "commitment",
    title: "What is your weekly commitment capability?",
    options: [
      "Highly consistent: Active weekly meetings",
      "Flexible: Bi-weekly workshops & panels",
      "Casual: Weekend debates & open DMs",
    ],
  },
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Circle Match — InteractUp" },
    {
      name: "description",
      content: "Share your interests and availability to get started with Circle Match.",
    },
  ];
}

export default function CircleMatch() {
  const { user } = useFirebaseAuth();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<AnswerKey, string>>({
    profile: "",
    priority: "",
    commitment: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isComplete = Object.values(answers).every(Boolean);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void getCircleMatch(user.uid).then((saved) => {
      if (active && saved) setAnswers((current) => ({ ...current, ...saved }));
    }).catch(() => { if (active) setError("We couldn't load your saved preferences."); });
    return () => { active = false; };
  }, [user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isComplete) return;
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent("/circle-match")}`);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await saveCircleMatch(user.uid, answers);
      setSubmitted(true);
    } catch (caughtError) {
      setError(getFirebaseErrorMessage(caughtError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="circle-match-page">
        <div className="circle-match-container">
          <a className="circle-match-back-link" href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to InteractUp
          </a>

          <header className="circle-match-heading">
            <p className="circle-match-eyebrow">
              <CircleUserRound size={16} aria-hidden="true" />
              CIRCLE MATCH
            </p>
            <h1>
              Find your people.
              <span>Start with you.</span>
            </h1>
            <p>
              Tell us what you do, what you want to grow, and how you like to
              show up. We’ll use this to shape your circle-match experience.
            </p>
          </header>

          <form className="circle-match-form" onSubmit={handleSubmit}>
            {questions.map((question, index) => (
              <fieldset className="circle-match-question" key={question.id}>
                <legend>
                  <span className="circle-match-question-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{question.title}</span>
                </legend>
                <div
                  className={`circle-match-options ${
                    question.id === "commitment"
                      ? "circle-match-options-commitment"
                      : ""
                  }`}
                >
                  {question.options.map((option) => (
                    <label
                      className={`circle-match-option ${
                        answers[question.id] === option ? "is-selected" : ""
                      }`}
                      key={option}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={() => {
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: option,
                          }));
                          setSubmitted(false);
                        }}
                        required
                      />
                      <span className="circle-match-radio" aria-hidden="true" />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            <div className="circle-match-submit-row">
              <button
                className="circle-match-submit"
                type="submit"
                disabled={!isComplete || saving}
              >
                {saving ? "Saving…" : "Save preferences"}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <p>Choose one answer for each question to continue.</p>
            </div>

            {error && <p className="auth-error" role="alert">{error}</p>}

            {submitted && (
              <p className="circle-match-confirmation" role="status">
                Your preferences are saved. We’ll use them to shape your circle-match experience.
              </p>
            )}
          </form>
        </div>
      </main>
    </>
  );
}
