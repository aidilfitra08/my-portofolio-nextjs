"use client";

import { useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBold,
  faCode,
  faEye,
  faItalic,
  faLink,
  faListOl,
  faListUl,
  faPen,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Button, TextArea } from "dil-ui";

import SafeRichText from "@/components/shared/SafeRichText";
import { extractLinksFromRichText } from "@/lib/safe-rich-text";

interface FormattedTextEditorProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  allowLists?: boolean;
  inlinePreview?: boolean;
  ariaLabel?: string;
}

export default function FormattedTextEditor({
  id,
  value,
  onChange,
  rows = 4,
  placeholder,
  allowLists = true,
  inlinePreview = false,
  ariaLabel,
}: FormattedTextEditorProps) {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const unsafeLinks = useMemo(
    () => extractLinksFromRichText(value).filter((link) => !link.safeUrl),
    [value]
  );

  const applyWrap = (
    prefix: string,
    suffix: string,
    fallbackText: string
  ) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const selected = value.slice(start, end);
    const inner = selected || fallbackText;
    const nextValue =
      value.slice(0, start) + prefix + inner + suffix + value.slice(end);
    onChange(nextValue);

    const nextSelectionStart = start + prefix.length;
    const nextSelectionEnd = nextSelectionStart + inner.length;
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(nextSelectionStart, nextSelectionEnd);
    });
  };

  const applyLinePrefix = (prefix: string, fallbackText: string) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const selected = value.slice(start, end);

    if (selected) {
      const transformed = selected
        .split("\n")
        .map((line, index) =>
          prefix === "1. " ? `${index + 1}. ${line}` : `${prefix}${line}`
        )
        .join("\n");
      const nextValue =
        value.slice(0, start) + transformed + value.slice(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        el?.focus();
        el?.setSelectionRange(start, start + transformed.length);
      });
      return;
    }

    const needsLeadingNewline = start > 0 && value[start - 1] !== "\n";
    const insertion = `${needsLeadingNewline ? "\n" : ""}${prefix}${fallbackText}`;
    const nextValue = value.slice(0, start) + insertion + value.slice(end);
    onChange(nextValue);
    const innerStart =
      start + (needsLeadingNewline ? 1 : 0) + prefix.length;
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(innerStart, innerStart + fallbackText.length);
    });
  };

  return (
    <div className="space-y-2">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)]">
        <div
          className="flex flex-wrap items-center gap-1"
          role="toolbar"
          aria-label="Text formatting controls"
        >
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={mode === "preview"}
            onClick={() => applyWrap("**", "**", "bold text")}
            aria-label="Bold"
            title="Bold (**text**)"
          >
            <FontAwesomeIcon icon={faBold} className="w-3.5 h-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={mode === "preview"}
            onClick={() => applyWrap("*", "*", "italic text")}
            aria-label="Italic"
            title="Italic (*text*)"
          >
            <FontAwesomeIcon icon={faItalic} className="w-3.5 h-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={mode === "preview"}
            onClick={() => applyWrap("`", "`", "code")}
            aria-label="Inline code"
            title="Inline code (`code`)"
          >
            <FontAwesomeIcon icon={faCode} className="w-3.5 h-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={mode === "preview"}
            onClick={() => applyWrap("[", "](https://example.com)", "link label")}
            aria-label="Insert link"
            title="Link ([label](https://...))"
          >
            <FontAwesomeIcon icon={faLink} className="w-3.5 h-3.5" />
          </Button>
          {allowLists ? (
            <>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                disabled={mode === "preview"}
                onClick={() => applyLinePrefix("- ", "List item")}
                aria-label="Bullet list"
                title="Bullet list (- item)"
              >
                <FontAwesomeIcon icon={faListUl} className="w-3.5 h-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                disabled={mode === "preview"}
                onClick={() => applyLinePrefix("1. ", "Step item")}
                aria-label="Numbered list"
                title="Numbered list (1. item)"
              >
                <FontAwesomeIcon icon={faListOl} className="w-3.5 h-3.5" />
              </Button>
            </>
          ) : null}
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant={mode === "write" ? "primary" : "ghost"}
            size="xs"
            onClick={() => setMode("write")}
            aria-pressed={mode === "write"}
          >
            <FontAwesomeIcon icon={faPen} className="w-3 h-3" />
            <span>Write</span>
          </Button>
          <Button
            type="button"
            variant={mode === "preview" ? "primary" : "ghost"}
            size="xs"
            onClick={() => setMode("preview")}
            aria-pressed={mode === "preview"}
          >
            <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
            <span>Preview</span>
          </Button>
        </div>
      </div>

      {mode === "write" ? (
        <TextArea
          ref={textareaRef}
          id={id}
          aria-label={ariaLabel}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder}
          aria-invalid={unsafeLinks.length > 0 || undefined}
          className={`bg-[var(--dil-color-surface)] border-2 text-sm resize-y ${
            unsafeLinks.length > 0
              ? "border-[var(--dil-color-danger)]"
              : "border-[var(--dil-color-border)]"
          }`}
        />
      ) : (
        <div
          className="min-h-24 p-3 rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] text-sm text-[var(--dil-color-text)]"
          aria-label="Formatted preview"
        >
          {value.trim() ? (
            <SafeRichText content={value} inline={inlinePreview} />
          ) : (
            <span className="text-[var(--dil-color-muted-text)] text-xs">
              Nothing to preview yet.
            </span>
          )}
        </div>
      )}

      {unsafeLinks.length > 0 ? (
        <Alert variant="danger" className="text-xs py-2">
          <span className="font-semibold text-[var(--dil-color-danger-text)]">
            Blocked unsafe link URL ({unsafeLinks[0].rawUrl}). Only http://,
            https://, and mailto: links are allowed.
          </span>
        </Alert>
      ) : (
        <p className="text-[11px] text-[var(--dil-color-muted-text)]">
          Supports <strong>**bold**</strong>, <em>*italic*</em>,{" "}
          <code className="portfolio-mono">`code`</code>,{" "}
          <code className="portfolio-mono">[link](https://...)</code>
          {allowLists ? ", and lists (- item / 1. item)" : ""}. Raw HTML is
          rendered as plain text.
        </p>
      )}
    </div>
  );
}
