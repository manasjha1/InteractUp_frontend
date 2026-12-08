import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { AuthApiError, loginAccount, registerAccount } from "../../lib/authApi";

export function AuthPage({ mode }: { mode: "sign-in" | "sign-up" }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const isSignUp = mode === "sign-up";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (isSignUp) {
        await registerAccount({ name: name.trim(), email: email.trim(), password });
        navigate(`/verify-email?email=${encodeURIComponent(email.trim())}`, { replace: true });
        return;
      }

      await loginAccount({ email: email.trim(), password });
      navigate("/dashboard", { replace: true });
    } catch (caughtError) {
      if (caughtError instanceof AuthApiError) {
        if (caughtError.code === "EMAIL_NOT_VERIFIED") {
          navigate(`/verify-email?email=${encodeURIComponent(email.trim())}`, { replace: true });
          return;
        }
        if (caughtError.code === "EMAIL_ALREADY_IN_USE") {
          setError("User already exists. Please sign in");
          return;
        }
        if (caughtError.code === "ACCOUNT_NOT_FOUND") {
          setError("Account not found. Please create an account first.");
          return;
        }
        if (caughtError.code === "INVALID_CREDENTIALS") {
          setError("Email or password is incorrect");
          return;
        }
        setError(caughtError.message);
      } else {
        setError("We couldn't complete that request. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <Link className="auth-brand" to="/" aria-label="InteractUp home">
          <span className="auth-brand-mark" aria-hidden="true">✦</span>
          <span>interact<span>up</span></span>
        </Link>

        <p className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
        <h1 id="auth-title">{isSignUp ? "Join InteractUp" : "Welcome back"}</h1>
        <p className="auth-description">
          {isSignUp
            ? "Create your account and start building confidence, one conversation at a time."
            : "Sign in to continue building your confidence and finding your voice."}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <>
              <label htmlFor="auth-name">Full name</label>
              <input
                id="auth-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
              />
            </>
          )}

          <label htmlFor="auth-email">Email address</label>
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            name="password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            minLength={isSignUp ? 12 : undefined}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={isSignUp ? "At least 12 characters" : "Enter your password"}
          />

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button className="auth-submit" type="submit" disabled={submitting}>
            {submitting ? "Please wait…" : isSignUp ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignUp ? "Already have an account? " : "New to InteractUp? "}
          <Link to={isSignUp ? "/login" : "/register"}>
            {isSignUp ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </section>
    </main>
  );
}
