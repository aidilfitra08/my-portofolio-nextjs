"use client";

import { useEffect, useState } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faExclamationTriangle,
  faLock,
  faSignOut,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Button, Card, Input, Label, Spinner } from "dil-ui";

interface AuthGateProps {
  children: (token: string, logout: () => void) => React.ReactNode;
}

type MeResponse = {
  id: string;
  email: string;
  name: string | null;
  approved: boolean;
};

const API_BASE =
  process.env.NEXT_PUBLIC_REST_API_URL || "http://localhost:3002";
const TOKEN_KEY = "user_auth_token";

function readStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function AuthLoading() {
  return (
    <div className="portfolio-page-shell min-h-screen flex items-center justify-center p-4">
      <Card padding="none" className="portfolio-card p-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" label="Verifying credentials..." />
          <p className="text-sm text-[var(--dil-color-muted-text)]">
            Verifying credentials...
          </p>
        </div>
      </Card>
    </div>
  );
}

export default function AuthGate(props: AuthGateProps) {
  const hydrated = useHydrated();
  return hydrated ? <AuthForm {...props} /> : <AuthLoading />;
}

function AuthForm({ children }: AuthGateProps) {
  const [initialToken] = useState(readStoredToken);
  const [loading, setLoading] = useState(Boolean(initialToken));
  const [token, setToken] = useState<string | null>(null);
  const [approved, setApproved] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState<string>("");

  useEffect(() => {
    if (!initialToken) return;

    const controller = new AbortController();
    const verify = async () => {
      try {
        const res = await fetch(API_BASE + "/me", {
          headers: { Authorization: "Bearer " + initialToken },
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Token invalid");
        const me = (await res.json()) as MeResponse;
        if (controller.signal.aborted) return;
        setToken(initialToken);
        setApproved(me.approved);
      } catch {
        if (!controller.signal.aborted && readStoredToken() === initialToken) {
          localStorage.removeItem(TOKEN_KEY);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void verify();

    return () => controller.abort();
  }, [initialToken]);

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setServerError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      if (data.approved === false) {
        setApproved(false);
        setToken(null);
        localStorage.removeItem(TOKEN_KEY);
      } else if (data.token) {
        localStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
        setApproved(true);
      }
    } catch (err) {
      const errorMsg =
        err instanceof Error && err.message ? err.message : "Login failed";
      if (
        errorMsg.includes("Failed to fetch") ||
        errorMsg.includes("NetworkError")
      ) {
        setServerError("Auth server is offline. Please try again later.");
      } else {
        setError(errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setServerError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      setMode("login");
    } catch (err) {
      const errorMsg =
        err instanceof Error && err.message
          ? err.message
          : "Registration failed";
      if (
        errorMsg.includes("Failed to fetch") ||
        errorMsg.includes("NetworkError")
      ) {
        setServerError("Auth server is offline. Please try again later.");
      } else {
        setError(errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setApproved(null);
  };

  if (loading) return <AuthLoading />;

  if (!approved && approved !== null) {
    return (
      <div className="portfolio-page-shell min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card padding="none" className="portfolio-card p-6 space-y-5">
            <div className="text-center space-y-2">
              <FontAwesomeIcon
                icon={faLock}
                className="text-4xl text-[var(--dil-color-danger-text)]"
              />
              <h1 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-text)]">
                Access Pending
              </h1>
              <p className="text-xs text-[var(--dil-color-muted-text)]">
                Account Status:{" "}
                <strong className="text-[var(--dil-color-danger-text)]">
                  PENDING
                </strong>
              </p>
            </div>

            <p className="text-sm text-[var(--dil-color-text)] leading-relaxed">
              Your account has been created and is awaiting admin approval. An
              administrator will review your registration and grant access
              shortly.
            </p>

            <Alert
              variant="warning"
              title="Awaiting Approval"
              icon={<FontAwesomeIcon icon={faExclamationTriangle} className="w-4 h-4" />}
              className="text-xs"
            >
              Check back later or contact the administrator if you need
              immediate access.
            </Alert>

            <Button
              type="button"
              variant="danger"
              size="lg"
              onClick={logout}
              className="w-full font-bold"
            >
              <FontAwesomeIcon icon={faSignOut} className="w-4 h-4" />
              <span>Logout</span>
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="portfolio-page-shell min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card padding="none" className="portfolio-card p-6 space-y-6">
            <div>
              <Button as={Link} href="/playground" variant="outline" size="xs">
                <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
                <span>Back</span>
              </Button>
            </div>

            <div className="text-center space-y-1">
              <h1 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-text)]">
                Playground Sign In
              </h1>
              <p className="text-xs text-[var(--dil-color-muted-text)]">
                Authenticate to access protected AI playground tools.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)]">
              <Button
                type="button"
                variant={mode === "login" ? "primary" : "ghost"}
                size="sm"
                aria-pressed={mode === "login"}
                onClick={() => {
                  setMode("login");
                  setError(null);
                }}
              >
                Login
              </Button>
              <Button
                type="button"
                variant={mode === "register" ? "primary" : "ghost"}
                size="sm"
                aria-pressed={mode === "register"}
                onClick={() => {
                  setMode("register");
                  setError(null);
                }}
              >
                Register
              </Button>
            </div>

            {mode === "login" ? (
              <form onSubmit={onLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="playground-login-email" className="text-xs font-bold">
                    Email
                  </Label>
                  <Input
                    id="playground-login-email"
                    type="email"
                    name="email"
                    placeholder="user@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="playground-login-password" className="text-xs font-bold">
                    Password
                  </Label>
                  <Input
                    id="playground-login-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                  />
                </div>

                {serverError ? (
                  <Alert
                    variant="warning"
                    title="Server Error"
                    icon={<FontAwesomeIcon icon={faExclamationTriangle} className="w-4 h-4" />}
                    className="text-xs"
                  >
                    {serverError}
                  </Alert>
                ) : null}

                {error ? (
                  <Alert variant="danger" title="Error" className="text-xs">
                    {error}
                  </Alert>
                ) : null}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full font-bold"
                >
                  {loading ? <Spinner size="xs" label="Signing in..." /> : "Sign In"}
                </Button>
                <p className="text-xs text-[var(--dil-color-muted-text)] text-center">
                  Authenticate via Supabase
                </p>
              </form>
            ) : (
              <form onSubmit={onRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="playground-register-name" className="text-xs font-bold">
                    Name (Optional)
                  </Label>
                  <Input
                    id="playground-register-name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="playground-register-email" className="text-xs font-bold">
                    Email
                  </Label>
                  <Input
                    id="playground-register-email"
                    type="email"
                    placeholder="user@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="playground-register-password" className="text-xs font-bold">
                    Password
                  </Label>
                  <Input
                    id="playground-register-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                  />
                </div>

                {serverError ? (
                  <Alert
                    variant="warning"
                    title="Server Error"
                    icon={<FontAwesomeIcon icon={faExclamationTriangle} className="w-4 h-4" />}
                    className="text-xs"
                  >
                    {serverError}
                  </Alert>
                ) : null}

                {error ? (
                  <Alert variant="danger" title="Error" className="text-xs">
                    {error}
                  </Alert>
                ) : null}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full font-bold"
                >
                  {loading ? (
                    <Spinner size="xs" label="Creating account..." />
                  ) : (
                    "Create Account"
                  )}
                </Button>

                <Alert variant="warning" title="Note" className="text-xs">
                  Admin approval is required before new accounts can access AI
                  tools.
                </Alert>
              </form>
            )}
          </Card>
        </div>
      </div>
    );
  }

  return <>{children(token, logout)}</>;
}
