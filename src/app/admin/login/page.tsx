"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setAuthToken, verifyCredentials, getAuthMode } from "@/lib/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faTerminal, faUser } from "@fortawesome/free-solid-svg-icons";
import { Button, Card, Input, Label, Spinner, Typewriter } from "dil-ui";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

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
      // Verify credentials based on environment
      const isValid = await verifyCredentials(username, password);

      if (isValid) {
        // Set auth token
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
    <PortfolioThemeProvider>
      <div className="min-h-screen bg-[#f5f1e8] dark:bg-[#0d0d0d] text-[#2a2a2a] dark:text-[#e0e0e0] font-mono flex items-center justify-center p-4 relative">
        {/* Scanline effect */}
        <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.03]">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-black to-transparent animate-pulse" />
        </div>

        {/* Grid background */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)
          `,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-md">
          {/* Login Card */}
          <Card
            padding="none"
            className="vintage-card dark:bg-[#1a1a1a] rounded-lg p-8 border-2 border-accent-green shadow-2xl crt-effect"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 text-accent-green mb-4">
                <FontAwesomeIcon icon={faTerminal} className="text-2xl" />
                <h1 className="text-xl font-bold">ADMIN PORTAL</h1>
              </div>
              <div className="text-sm text-[#2a2a2a] dark:text-[#c0c0c0] font-mono flex items-center justify-center gap-2">
                <span className="text-[#ffb000]" aria-hidden="true">
                  $
                </span>
                <Typewriter
                  text={fullText}
                  duration={1}
                  style={{ width: `${fullText.length}ch` }}
                  className="text-sm text-[#2a2a2a] dark:text-[#c0c0c0] max-w-full"
                />
              </div>
            </div>

            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-accent-green/30">
              <div className="flex gap-2" aria-hidden="true">
                <div className="w-3 h-3 rounded-full bg-[#ff6b6b]" />
                <div className="w-3 h-3 rounded-full bg-[#ffb000]" />
                <div className="w-3 h-3 rounded-full bg-accent-green" />
              </div>
              <span className="text-accent-green text-xs ml-2">
                authentication
              </span>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Username Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="admin-username"
                  className="text-sm text-accent-green"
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
                  className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-accent-green font-mono text-sm placeholder:text-[#6b6b6b] dark:placeholder:text-[#808080]"
                  placeholder="admin"
                  disabled={isLoading}
                  invalid={Boolean(error)}
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="admin-password"
                  className="text-sm text-accent-green"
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
                  className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-accent-green font-mono text-sm placeholder:text-[#6b6b6b] dark:placeholder:text-[#808080]"
                  placeholder="••••••••"
                  disabled={isLoading}
                  invalid={Boolean(error)}
                />
              </div>

              {/* Error Message */}
              {error ? (
                <div
                  role="alert"
                  className="p-3 rounded bg-[#ff6b6b]/15 border-l-4 border-[#ff6b6b]"
                >
                  <p className="text-[#991b1b] dark:text-[#ffb4b4] text-sm flex items-center gap-2 font-semibold">
                    <span className="font-bold" aria-hidden="true">
                      ✗
                    </span>
                    <span>{error}</span>
                  </p>
                </div>
              ) : null}

              {/* Login Button */}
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

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-accent-green/30 text-center">
              <p className="text-xs text-[#6b6b6b] dark:text-[#a0a0a0]">
                <span className="text-accent-green" aria-hidden="true">
                  »
                </span>{" "}
                Secure admin access
              </p>
              {getAuthMode() === "development" && (
                <p className="text-xs text-[#6b6b6b] dark:text-[#a0a0a0] mt-2">
                  Default credentials:{" "}
                  <span className="text-[#b45309] dark:text-[#ffb000] font-semibold">
                    admin
                  </span>{" "}
                  /{" "}
                  <span className="text-[#b45309] dark:text-[#ffb000] font-semibold">
                    password
                  </span>
                </p>
              )}
            </div>
          </Card>

          {/* Decorative elements */}
          <div className="mt-8 text-center text-xs text-[#6b6b6b] dark:text-[#a0a0a0] space-y-2">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              <span>System ready</span>
              <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </PortfolioThemeProvider>
  );
}
