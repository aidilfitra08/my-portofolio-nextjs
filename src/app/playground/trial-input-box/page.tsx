"use client";

import {
  useState,
  useRef,
  useEffect,
  type ClipboardEvent,
  type KeyboardEvent,
  type ChangeEvent,
  type JSX,
} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faCopy,
  faSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Button, Card } from "dil-ui";

import PlaygroundShell from "../components/PlaygroundShell";

export default function CharacterInput(): JSX.Element {
  const numInputs = 6;
  const [values, setValues] = useState<string[]>(Array(numInputs).fill(""));
  const [copied, setCopied] = useState<boolean>(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleInputChange = (index: number, value: string): void => {
    if (value.length <= 1) {
      const newValues = [...values];
      newValues[index] = value;
      setValues(newValues);

      if (value && index < numInputs - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    index: number,
    e: KeyboardEvent<HTMLInputElement>
  ): void => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newValues = [...values];

      if (values[index]) {
        newValues[index] = "";
        setValues(newValues);
      } else if (index > 0) {
        newValues[index - 1] = "";
        setValues(newValues);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");

    if (pastedText) {
      const newValues = [...values];
      const chars = pastedText.split("").slice(0, numInputs);

      chars.forEach((char, i) => {
        if (i < numInputs) {
          newValues[i] = char;
        }
      });

      setValues(newValues);

      const nextIndex = Math.min(chars.length, numInputs - 1);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const joinedValue = values.join("");

  const clearAll = (): void => {
    setValues(Array(numInputs).fill(""));
    inputRefs.current[0]?.focus();
  };

  return (
    <PlaygroundShell
      title="Character Input (OTP Boxes)"
      retroTitle="[CHARACTER_INPUT]"
      subtitle="Six-box OTP / verification code input prototype with auto-advance, backspace navigation, and clipboard paste."
      retroCommand="input_handler --boxes=6"
      icon={faSquare}
      maxWidth="2xl"
    >
      <Card padding="none" className="portfolio-card p-6 md:p-8 space-y-6">
        <p className="text-sm text-center text-[var(--dil-color-muted-text)]">
          Enter one character per box, press Backspace to step back, or paste a
          6-character code directly.
        </p>

        <div className="flex justify-center gap-2 sm:gap-3 flex-wrap">
          {values.map((value, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              aria-label={`Character ${index + 1} of ${numInputs}`}
              value={value}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleInputChange(index, e.target.value)
              }
              onKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
                handleKeyDown(index, e)
              }
              onPaste={handlePaste}
              onClick={() => inputRefs.current[index]?.focus()}
              className="w-12 h-12 sm:w-14 sm:h-14 text-center text-xl portfolio-mono font-bold border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-text)] rounded-[var(--dil-radius-sm)] focus:outline-none focus:border-[var(--dil-color-primary-text)] focus-visible:ring-2 focus-visible:ring-[var(--dil-color-primary)]"
              maxLength={1}
            />
          ))}
        </div>

        <div className="space-y-4">
          <div className="rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4 text-center">
            <p className="text-xs text-[var(--dil-color-muted-text)] mb-1">
              Output Value
            </p>
            <p className="text-xl portfolio-mono font-bold text-[var(--dil-color-primary-text)] break-all">
              {joinedValue || "[EMPTY]"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              variant="danger"
              size="md"
              onClick={clearAll}
              className="flex-1 font-semibold"
            >
              <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
              <span>Clear All</span>
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={!joinedValue}
              onClick={() => {
                void navigator.clipboard.writeText(joinedValue);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
              className="flex-1 font-semibold"
            >
              <FontAwesomeIcon
                icon={copied ? faCheck : faCopy}
                className="w-4 h-4"
              />
              <span>{copied ? "Copied!" : "Copy Value"}</span>
            </Button>
          </div>
        </div>

        <Alert variant="info" title="Keyboard & Clipboard Tips" className="text-xs">
          <ul className="list-disc pl-4 space-y-1">
            <li>Type any character to advance automatically to the next box.</li>
            <li>Press Backspace to clear and move back one box.</li>
            <li>Paste up to 6 characters into any box to fill all inputs.</li>
          </ul>
        </Alert>
      </Card>
    </PlaygroundShell>
  );
}
