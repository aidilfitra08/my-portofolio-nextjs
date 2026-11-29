"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faCopy,
  faEye,
  faEyeSlash,
  faRotate,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Button, Card, IconButton } from "dil-ui";

import type { Secret } from "../page";

interface SecretCardProps {
  secret: Secret;
  onToggleVisibility: () => void;
  onCopy: () => void;
  onRegenerate: () => void;
  onDelete?: () => void;
}

function getMaskedValue(value: string): string {
  if (value.length <= 8) return value;
  const start = value.substring(0, 4);
  const end = value.substring(value.length - 4);
  const middle = "*".repeat(Math.max(3, value.length - 8));
  return `${start}${middle}${end}`;
}

const TYPE_LABELS: Record<Secret["type"], string> = {
  "api-key": "API Key",
  "jwt-secret": "JWT Secret",
  "oauth-token": "OAuth Token",
  "random-hex": "Random Hex",
  "random-base64": "Random Base64",
};

export default function SecretCard({
  secret,
  onToggleVisibility,
  onCopy,
  onRegenerate,
  onDelete,
}: SecretCardProps) {
  const isCopied = secret.copyId !== undefined;

  return (
    <Card padding="none" className="portfolio-card p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="secondary" className="normal-case tracking-normal">
          {TYPE_LABELS[secret.type]}
        </Badge>
        <span className="portfolio-mono text-xs text-[var(--dil-color-muted-text)]">
          {secret.length} chars
        </span>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={onCopy}
          title="Click to copy secret"
          className="w-full text-left cursor-pointer p-3 rounded-[var(--dil-radius-sm)] bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] portfolio-mono text-sm text-[var(--dil-color-text)] break-all hover:border-[var(--dil-color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
        >
          {secret.isVisible ? secret.value : getMaskedValue(secret.value)}
        </button>
        {isCopied ? (
          <Badge
            variant="primary"
            className="absolute top-2 right-2 inline-flex items-center gap-1"
          >
            <FontAwesomeIcon icon={faCheck} className="w-3 h-3" />
            <span>Copied</span>
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={onToggleVisibility}
          className="flex-1 font-semibold"
        >
          <FontAwesomeIcon
            icon={secret.isVisible ? faEyeSlash : faEye}
            className="w-3.5 h-3.5"
          />
          <span>{secret.isVisible ? "Hide" : "Show"}</span>
        </Button>

        <Button
          type="button"
          variant={isCopied ? "primary" : "outline"}
          size="xs"
          onClick={onCopy}
          className="flex-1 font-semibold"
        >
          <FontAwesomeIcon
            icon={isCopied ? faCheck : faCopy}
            className="w-3.5 h-3.5"
          />
          <span>{isCopied ? "Copied" : "Copy"}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={onRegenerate}
          className="flex-1 font-semibold"
        >
          <FontAwesomeIcon icon={faRotate} className="w-3.5 h-3.5" />
          <span>Regen</span>
        </Button>

        {onDelete ? (
          <IconButton
            type="button"
            variant="ghost"
            size="xs"
            aria-label="Delete secret"
            title="Delete secret"
            onClick={onDelete}
            icon={<FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />}
            className="text-[var(--dil-color-danger-text)] border-transparent shadow-none"
          />
        ) : null}
      </div>
    </Card>
  );
}
