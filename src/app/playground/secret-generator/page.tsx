"use client";

import { useRef, useState } from "react";
import { faKey, faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Card, Label, Select, Slider } from "dil-ui";

import PlaygroundShell from "../components/PlaygroundShell";
import SecretCard from "./components/SecretCard";

export interface Secret {
  id: string;
  type:
    | "api-key"
    | "jwt-secret"
    | "oauth-token"
    | "random-hex"
    | "random-base64";
  value: string;
  length: number;
  isVisible: boolean;
  copyId?: number;
}

const TYPE_DESCRIPTIONS: Record<Secret["type"], string> = {
  "api-key": "Alphanumeric + dash/underscore",
  "jwt-secret": "High entropy with special characters",
  "oauth-token": "Alphanumeric only",
  "random-hex": "Hexadecimal (0-9, a-f)",
  "random-base64": "Base64 characters",
};

const PRESETS = [32, 64, 128, 256, 384] as const;

function generateSecret(type: Secret["type"], customLength: number): string {
  const charset: Record<Secret["type"], string> = {
    "api-key":
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
    "jwt-secret":
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",
    "oauth-token":
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    "random-hex": "0123456789abcdef",
    "random-base64":
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
  };

  const chars = charset[type];
  let result = "";

  const randomValues = new Uint32Array(customLength);
  crypto.getRandomValues(randomValues);

  for (let i = 0; i < customLength; i++) {
    result += chars[randomValues[i] % chars.length];
  }

  return result;
}

export default function SecretGeneratorPage() {
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [secretType, setSecretType] = useState<Secret["type"]>("api-key");
  const [length, setLength] = useState(32);
  const copySequence = useRef(0);

  const handleGenerate = () => {
    const newSecret: Secret = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: secretType,
      value: generateSecret(secretType, length),
      length,
      isVisible: false,
    };
    setSecrets((prev) => [newSecret, ...prev]);
  };

  const toggleVisibility = (id: string) => {
    setSecrets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isVisible: !s.isVisible } : s))
    );
  };

  const handleCopy = async (id: string) => {
    const secret = secrets.find((item) => item.id === id);
    if (!secret) return;

    try {
      await navigator.clipboard.writeText(secret.value);
    } catch (error) {
      console.error("Failed to copy the secret:", error);
      return;
    }

    const copyId = ++copySequence.current;
    setSecrets((current) =>
      current.map((item) =>
        item.id === id && item.value === secret.value
          ? { ...item, copyId }
          : item
      )
    );
    setTimeout(() => {
      setSecrets((current) =>
        current.map((item) =>
          item.id === id && item.copyId === copyId
            ? { ...item, copyId: undefined }
            : item
        )
      );
    }, 2000);
  };

  const handleRegenerate = (id: string) => {
    setSecrets((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              value: generateSecret(s.type, s.length),
              isVisible: false,
              copyId: undefined,
            }
          : s
      )
    );
  };

  const handleDelete = (id: string) => {
    setSecrets((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <PlaygroundShell
      title="Secret Generator"
      retroTitle="[SECRET_GENERATOR]"
      subtitle="Generate cryptographically strong keys, tokens, and hex/base64 secrets locally via Web Crypto API."
      retroCommand="./generate --secure --crypto"
      icon={faLock}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        <Card padding="none" className="portfolio-card p-6 space-y-5">
          <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)]">
            Configuration
          </h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="secret-type" className="text-xs font-bold">
                Secret Type
              </Label>
              <Select
                id="secret-type"
                value={secretType}
                onChange={(e) =>
                  setSecretType(e.target.value as Secret["type"])
                }
                className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
              >
                <option value="api-key">API Key</option>
                <option value="jwt-secret">JWT Secret</option>
                <option value="oauth-token">OAuth Token</option>
                <option value="random-hex">Random Hex</option>
                <option value="random-base64">Random Base64</option>
              </Select>
              <p className="text-xs text-[var(--dil-color-muted-text)]">
                {TYPE_DESCRIPTIONS[secretType]}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="secret-length-slider" className="text-xs font-bold">
                  Length
                </Label>
                <span className="portfolio-mono text-xs font-bold text-[var(--dil-color-primary-text)]">
                  {length} chars
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {PRESETS.map((preset) => (
                  <Button
                    key={preset}
                    type="button"
                    variant={length === preset ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setLength(preset)}
                    className="font-bold text-xs"
                  >
                    {preset}
                  </Button>
                ))}
              </div>

              <Slider
                id="secret-length-slider"
                aria-label="Secret length"
                min={8}
                max={384}
                step={1}
                value={[length]}
                onValueChange={([next]) => {
                  if (next !== undefined) setLength(next);
                }}
              />
              <div className="flex justify-between text-xs text-[var(--dil-color-muted-text)] portfolio-mono">
                <span>Min: 8</span>
                <span>Max: 384</span>
              </div>
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={handleGenerate}
              className="w-full font-bold"
            >
              <FontAwesomeIcon icon={faKey} className="w-4 h-4" />
              <span>Generate Secret</span>
            </Button>
          </div>
        </Card>

        {secrets.length > 0 ? (
          <div className="space-y-3">
            <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)]">
              Generated Secrets ({secrets.length})
            </h2>
            {secrets.map((secret) => (
              <SecretCard
                key={secret.id}
                secret={secret}
                onToggleVisibility={() => toggleVisibility(secret.id)}
                onCopy={() => void handleCopy(secret.id)}
                onRegenerate={() => handleRegenerate(secret.id)}
                onDelete={() => handleDelete(secret.id)}
              />
            ))}
          </div>
        ) : (
          <Card
            padding="none"
            className="portfolio-card border-dashed p-8 text-center"
          >
            <p className="text-sm text-[var(--dil-color-muted-text)]">
              No secrets generated yet. Configure options above and click{" "}
              <strong>Generate Secret</strong>.
            </p>
          </Card>
        )}
      </div>
    </PlaygroundShell>
  );
}
