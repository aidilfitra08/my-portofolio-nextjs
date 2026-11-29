"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faRobot,
  faSignOut,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Button } from "dil-ui";
import Link from "next/link";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

interface ChatHeaderProps {
  onClearHistory: () => void;
  onLogout: () => void;
  speechSupported: boolean;
}

export default function ChatHeader({
  onClearHistory,
  onLogout,
  speechSupported,
}: ChatHeaderProps) {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  return (
    <header className="sticky top-0 bg-[var(--dil-color-surface)] border-b-2 border-[var(--dil-color-border)] p-4 z-20">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <Button as={Link} href="/playground" variant="outline" size="sm">
            <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
            <span>Back</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClearHistory}
              title="Clear conversation history"
            >
              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </Button>

            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={onLogout}
              title="Logout"
            >
              <FontAwesomeIcon icon={faSignOut} className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faRobot}
              className="text-2xl text-[var(--dil-color-primary-text)]"
            />
            <div>
              <h1 className="portfolio-heading text-xl md:text-2xl font-bold text-[var(--dil-color-text)]">
                {isRetro ? "[AI_ASSISTANT]" : "AI Assistant"}
              </h1>
              <p className="text-xs text-[var(--dil-color-muted-text)] mt-0.5">
                {isRetro
                  ? `$ ./chat --mode=personal${speechSupported ? " --voice=enabled" : ""}`
                  : "Streaming assistant with conversation history"}
              </p>
            </div>
          </div>
          {speechSupported ? (
            <Badge variant="outline" className="normal-case tracking-normal">
              Voice enabled
            </Badge>
          ) : null}
        </div>
      </div>
    </header>
  );
}
