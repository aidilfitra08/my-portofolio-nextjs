"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot, faUser } from "@fortawesome/free-solid-svg-icons";
import { Card } from "dil-ui";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { markdownComponents } from "../utils/markdownComponents";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] flex items-center justify-center shrink-0 ${
          isUser
            ? "bg-[var(--dil-color-primary)] text-[var(--dil-color-primary-foreground)]"
            : "bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-primary-text)]"
        }`}
      >
        <FontAwesomeIcon
          icon={isUser ? faUser : faRobot}
          className="text-sm"
        />
      </div>

      <Card
        padding="none"
        className={`portfolio-card max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl p-3.5 ${
          isUser
            ? "bg-[var(--dil-color-surface-subtle)]"
            : "bg-[var(--dil-color-surface)]"
        }`}
      >
        {!isUser ? (
          <div className="text-sm leading-relaxed prose prose-sm max-w-none text-[var(--dil-color-text)]">
            <ReactMarkdown
              components={markdownComponents}
              rehypePlugins={[rehypeHighlight]}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        ) : (
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-[var(--dil-color-text)]">
            {message.text}
          </p>
        )}
        <p className="portfolio-mono text-[11px] mt-2 text-[var(--dil-color-muted-text)]">
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </Card>
    </div>
  );
}
