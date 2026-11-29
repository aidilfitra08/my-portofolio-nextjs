"use client";

import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "dil-ui";
import Link from "next/link";
import type { ReactNode } from "react";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

interface PlaygroundShellProps {
  title: string;
  retroTitle?: string;
  subtitle?: string;
  retroCommand?: string;
  icon?: IconDefinition;
  backHref?: string;
  backLabel?: string;
  maxWidth?: "2xl" | "4xl" | "6xl";
  children: ReactNode;
}

const maxWidthClasses = {
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "6xl": "max-w-6xl",
} as const;

export default function PlaygroundShell({
  title,
  retroTitle,
  subtitle,
  retroCommand,
  icon,
  backHref = "/playground",
  backLabel = "Back to Playground",
  maxWidth = "4xl",
  children,
}: PlaygroundShellProps) {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  return (
    <main className="portfolio-page-shell min-h-screen py-10 md:py-14 px-4 sm:px-6 relative">
      <div
        className="portfolio-retro-only fixed inset-0 pointer-events-none z-40 opacity-[0.03]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black to-transparent animate-pulse" />
      </div>

      <div className={`${maxWidthClasses[maxWidth]} mx-auto relative z-10`}>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Button as={Link} href={backHref} variant="outline" size="sm">
            <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
            <span>
              {isRetro
                ? `[${backLabel.toUpperCase().replace(/\s+/g, "_")}]`
                : backLabel}
            </span>
          </Button>
        </div>

        <header className="mb-8 pb-5 border-b-2 border-[var(--dil-color-border)]">
          <div className="flex items-center gap-3">
            {icon ? (
              <FontAwesomeIcon
                icon={icon}
                className="text-2xl text-[var(--dil-color-primary-text)] shrink-0"
              />
            ) : null}
            <h1 className="portfolio-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--dil-color-text)] tracking-tight">
              {isRetro && retroTitle ? retroTitle : title}
            </h1>
          </div>
          {isRetro && retroCommand ? (
            <p className="portfolio-mono text-xs sm:text-sm text-[var(--dil-color-muted-text)] mt-2">
              <span className="text-[var(--dil-color-secondary-text)]">$</span>{" "}
              {retroCommand}
            </p>
          ) : subtitle ? (
            <p className="text-sm sm:text-base text-[var(--dil-color-muted-text)] mt-2">
              {subtitle}
            </p>
          ) : null}
        </header>

        {children}
      </div>
    </main>
  );
}
