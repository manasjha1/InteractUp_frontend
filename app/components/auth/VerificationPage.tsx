import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { AuthApiError, resendEmailCode, verifyEmailCode } from "../../lib/authApi";

export function VerificationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get("email") || "";
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      await verifyEmailCode({ email, code });
      navigate("/", { replace: true });
    } catch (caughtError) {
      if (caughtError instanceof AuthApiError) {
        setError(
          caughtError.code === "INVALID_OR_EXPIRED_CODE"
            ? "That code is invalid or expired. Request a new code or log in to get another."
            : caughtError.message,
        );
      } else {
        setError("We couldn't verify your email. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    if (!email) {
      setError("Enter your email by returning to the sign-up or login screen.");
      return;
    }
    setError(null);
    setNotice(null);
    setResending(true);
    try {
      await resendEmailCode(email);
      setNotice("If this account needs verification, a code will arrive shortly. Check your inbox.");
    } catch (caughtError) {
      setError(caughtError instanceof AuthApiError ? caughtError.message : "We couldn't resend the code.");
    } finally {
      setResending(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="verification-title">
        <Link className="auth-brand" to="/" aria-label="InteractUp home">
          <span className="auth-brand-mark" aria-hidden="true">✦</span>
          <span>interact<span>up</span></span>
        </Link>
        <p className="auth-eyebrow">ONE QUICK STEP</p>
        <h1 id="verification-title">Verify your email</h1>
        <p className="auth-description verification-message">
          Enter the 6-digit code sent to <strong>{email || "your email address"}</strong> to verify your account.
        </p>

        <form className="auth-form" onSubmit={handleVerify}>
          <label htmlFor="verification-code">Verification code</label>
          <input
            id="verification-code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            value={code}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="000000"
            aria-describedby={error ? "verification-error" : undefined}
          />
          {error && <p className="auth-error" id="verification-error" role="alert">{error}</p>}
          {notice && <p className="auth-notice" role="status">{notice}</p>}
          <button className="auth-submit" type="submit" disabled={submitting || !email}>
            {submitting ? "Verifying…" : "Verify email"}
          </button>
        </form>

        <button className="auth-resend" type="button" onClick={handleResend} disabled={resending}>
          {resending ? "Sending…" : "Resend code"}
        </button>
        <Link className="auth-submit auth-login-link" to="/login">Back to login</Link>
      </section>
    </main>
  );
}
