"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setAuthToken, verifyCredentials, getAuthMode } from "@/lib/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faTerminal, faUser } from "@fortawesome/free-solid-svg-icons";
import { Button, Card, Input, Label, Spinner, Typewriter } from "dil-ui";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fullText = "admin_access";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const isValid = await verifyCredentials(username, password);

      if (isValid) {
        const token = btoa(`${username}:${Date.now()}`);
        setAuthToken(token);
        router.push("/admin/dashboard");
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("An error occurred during login");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="portfolio-page-shell min-h-screen flex items-center justify-center p-4 relative">
      <div
        className="portfolio-retro-only fixed inset-0 pointer-events-none z-40 opacity-[0.03]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black to-transparent animate-pulse" />
      </div>

      <div
        className="portfolio-retro-only absolute inset-0 opacity-10 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(var(--dil-effect-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--dil-effect-grid) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <Card padding="none" className="portfolio-card p-8 shadow-2xl crt-effect">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 text-[var(--dil-color-primary-text)] mb-4">
              <FontAwesomeIcon icon={faTerminal} className="text-2xl" />
              <h1 className="portfolio-heading text-xl font-bold">
                ADMIN PORTAL
              </h1>
            </div>
            <div className="text-sm text-[var(--dil-color-muted-text)] portfolio-mono flex items-center justify-center gap-2">
              <span
                className="text-[var(--dil-color-secondary-text)]"
                aria-hidden="true"
              >
                $
              </span>
              <Typewriter
                text={fullText}
                duration={1}
                style={{ width: `${fullText.length}ch` }}
                className="text-sm text-[var(--dil-color-muted-text)] max-w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[var(--dil-color-border)]">
            <div className="flex gap-2" aria-hidden="true">
              <div className="w-3 h-3 rounded-full bg-[var(--dil-color-danger)]" />
              <div className="w-3 h-3 rounded-full bg-[var(--dil-color-warning)]" />
              <div className="w-3 h-3 rounded-full bg-[var(--dil-color-success)]" />
            </div>
            <span className="portfolio-mono text-[var(--dil-color-primary-text)] text-xs ml-2">
              authentication
            </span>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label
                htmlFor="admin-username"
                className="text-sm font-semibold text-[var(--dil-color-primary-text)]"
              >
                <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
                Username
              </Label>
              <Input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                placeholder="admin"
                disabled={isLoading}
                invalid={Boolean(error)}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="admin-password"
                className="text-sm font-semibold text-[var(--dil-color-primary-text)]"
              >
                <FontAwesomeIcon icon={faLock} className="w-4 h-4" />
                Password
              </Label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                placeholder="••••••••"
                disabled={isLoading}
                invalid={Boolean(error)}
              />
            </div>

            {error ? (
              <div
                role="alert"
                className="p-3 rounded border-l-4 border-[var(--dil-color-danger)] bg-[var(--dil-color-surface-subtle)]"
              >
                <p className="text-[var(--dil-color-danger-text)] text-sm flex items-center gap-2 font-semibold">
                  <span className="font-bold" aria-hidden="true">
                    ✗
                  </span>
                  <span>{error}</span>
                </p>
              </div>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isLoading}
              className="w-full font-bold flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Spinner size="sm" label="Authenticating..." />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faLock} className="w-4 h-4" />
                  <span>Enter Portal</span>
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-[var(--dil-color-border)] text-center">
            <p className="text-xs text-[var(--dil-color-muted-text)]">
              <span
                className="text-[var(--dil-color-primary-text)]"
                aria-hidden="true"
              >
                »
              </span>{" "}
              Secure admin access
            </p>
            {getAuthMode() === "development" && (
              <p className="text-xs text-[var(--dil-color-muted-text)] mt-2">
                Default credentials:{" "}
                <span className="text-[var(--dil-color-secondary-text)] font-semibold">
                  admin
                </span>{" "}
                /{" "}
                <span className="text-[var(--dil-color-secondary-text)] font-semibold">
                  password
                </span>
              </p>
            )}
          </div>
        </Card>

        <div className="mt-8 text-center text-xs text-[var(--dil-color-muted-text)] space-y-2">
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[var(--dil-color-primary)] animate-pulse" />
            <span>System ready</span>
            <div className="w-2 h-2 rounded-full bg-[var(--dil-color-primary)] animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
