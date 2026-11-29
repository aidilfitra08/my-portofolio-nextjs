"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMicrophone,
  faMicrophoneSlash,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Card, IconButton, Spinner, TextArea } from "dil-ui";

interface InputAreaProps {
  input: string;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
  isLoading: boolean;
  speechSupported: boolean;
  isListening: boolean;
  onToggleListening: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

export default function InputArea({
  input,
  onInputChange,
  onSendMessage,
  isLoading,
  speechSupported,
  isListening,
  onToggleListening,
  onKeyPress,
}: InputAreaProps) {
  return (
    <div className="sticky bottom-0 p-4 z-20">
      <div className="max-w-4xl mx-auto">
        <Card padding="none" className="portfolio-card p-3.5 space-y-2">
          <div className="flex items-end gap-2">
            <TextArea
              aria-label="Message input"
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyPress={onKeyPress}
              placeholder="Type your message here..."
              className="flex-1 resize-none bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] text-sm min-h-[52px] max-h-32"
              rows={2}
              disabled={isLoading}
            />

            {speechSupported ? (
              <IconButton
                type="button"
                variant={isListening ? "primary" : "outline"}
                size="md"
                onClick={onToggleListening}
                disabled={isLoading}
                aria-label={isListening ? "Stop recording" : "Start voice input"}
                title={isListening ? "Stop recording" : "Start voice input"}
                icon={
                  <FontAwesomeIcon
                    icon={isListening ? faMicrophoneSlash : faMicrophone}
                    className="w-4 h-4"
                  />
                }
              />
            ) : null}

            <IconButton
              type="button"
              variant="primary"
              size="md"
              onClick={onSendMessage}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              title="Send message"
              icon={
                isLoading ? (
                  <Spinner size="xs" label="Sending..." />
                ) : (
                  <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
                )
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--dil-color-muted-text)]">
            <span>
              <kbd className="portfolio-mono px-1.5 py-0.5 rounded bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] text-[11px]">
                Enter
              </kbd>{" "}
              to send &middot;{" "}
              <kbd className="portfolio-mono px-1.5 py-0.5 rounded bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] text-[11px]">
                Shift+Enter
              </kbd>{" "}
              for new line
            </span>
            {isListening ? (
              <Badge
                variant="secondary"
                className="animate-pulse normal-case tracking-normal"
              >
                Listening
              </Badge>
            ) : null}
          </div>
        </Card>
      </div>
    </div>
  );
}
