import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { logoutAccount } from "../lib/authApi";
import { useBackendAuth } from "../lib/useBackendAuth";

export function meta() {
  return [{ title: "Dashboard — InteractUp" }];
}

export default function Dashboard() {
  const { user, loading, error } = useBackendAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate("/login", { replace: true });
  }, [loading, navigate, user]);

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(null);
    try {
      await logoutAccount();
      navigate("/login", { replace: true });
    } catch {
      setSignOutError("We couldn't log you out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }

  if (loading || !user) {
    return <main className="dashboard-loading" aria-live="polite">Loading your dashboard…</main>;
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <a className="auth-brand" href="/" aria-label="InteractUp home">
          <span className="auth-brand-mark" aria-hidden="true">✦</span>
          <span>interact<span>up</span></span>
        </a>
        <button className="dashboard-logout" type="button" onClick={handleSignOut} disabled={signingOut}>
          {signingOut ? "Logging out…" : "Log out"}
        </button>
      </header>
      <section className="dashboard-welcome">
        <p className="auth-eyebrow">INTERACTUP</p>
        <h1>Welcome in.</h1>
        <p>You’re signed in as <strong>{user.email}</strong>.</p>
        {error && <p className="auth-error" role="alert">{error}</p>}
        {signOutError && <p className="auth-error" role="alert">{signOutError}</p>}
      </section>
    </main>
  );
}
