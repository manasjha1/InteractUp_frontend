const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL as string | undefined
)?.replace(/\/$/, "") || "http://localhost:5000/api/v1";

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  code?: string;
  data: T;
}

export class AuthApiError extends Error {
  constructor(message: string, public readonly code?: string) {
    super(message);
    this.name = "AuthApiError";
  }
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "member" | "admin" | "super_admin";
}

async function request<T>(
  endpoint: string,
  body?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/auth${endpoint}`, {
    method: body ? "POST" : "GET",
    credentials: "include",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  let payload: ApiEnvelope<T>;
  try {
    payload = (await response.json()) as ApiEnvelope<T>;
  } catch {
    throw new AuthApiError("The server returned an unreadable response");
  }

  if (!response.ok || !payload.success) {
    throw new AuthApiError(payload.message || "The request could not be completed", payload.code);
  }
  return payload.data;
}

export function registerAccount(input: { name: string; email: string; password: string }) {
  return request<{ email: string }>("/register", input);
}

export function loginAccount(input: { email: string; password: string }) {
  return request<{ expiresIn: number; user: AuthUser }>("/login", input);
}

export function verifyEmailCode(input: { email: string; code: string }) {
  return request<{ expiresIn: number; user: AuthUser }>("/verify-email", input);
}

export function resendEmailCode(email: string) {
  return request<null>("/resend-verification", { email });
}

export function getCurrentUser() {
  return request<{ user: AuthUser }>("/me");
}

export function logoutAccount() {
  return request<null>("/logout", {});
}
