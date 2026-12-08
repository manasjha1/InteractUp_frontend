import { useEffect, useState } from "react";
import { getCurrentUser, type AuthUser } from "./authApi";

export function useBackendAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getCurrentUser()
      .then(({ user: currentUser }) => {
        if (!cancelled) setUser(currentUser);
      })
      .catch((caughtError: unknown) => {
        if (!cancelled) {
          setUser(null);
          if (caughtError instanceof TypeError) {
            setError("Could not connect to the InteractUp API");
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { user, loading, error };
}
