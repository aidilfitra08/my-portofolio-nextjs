"use client";

import { useRef, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot } from "@fortawesome/free-solid-svg-icons";
import { Card, Spinner } from "dil-ui";
import MessageBubble from "./MessageBubble";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export default function ChatMessages({
  messages,
  isLoading,
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevMessageCountRef = useRef(messages.length);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  }, []);

  useEffect(() => {
    if (messages.length > prevMessageCountRef.current) {
      scrollToBottom();
      prevMessageCountRef.current = messages.length;
    }
  }, [messages.length, scrollToBottom]);

  return (
    <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col p-4">
        <div className="flex-1 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {isLoading ? (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] flex items-center justify-center shrink-0">
                <FontAwesomeIcon
                  icon={faRobot}
                  className="text-[var(--dil-color-primary-text)] text-sm"
                />
              </div>
              <Card padding="none" className="portfolio-card p-3">
                <div className="flex items-center gap-2 text-sm text-[var(--dil-color-muted-text)]">
                  <Spinner size="xs" label="Processing..." />
                  <span>Processing...</span>
                </div>
              </Card>
            </div>
          ) : null}

          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );
}
