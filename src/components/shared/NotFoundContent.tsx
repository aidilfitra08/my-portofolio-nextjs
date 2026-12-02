"use client";

import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faArrowLeft,
  faArrowRight,
  faEnvelope,
  faFlask,
  faFolderOpen,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Button, Card, Progress } from "dil-ui";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import { useHydrated } from "@/hooks/useHydrated";
import {
  SITE_DESTINATIONS,
  formatRequestedPath,
  type SiteDestination,
} from "@/lib/site-nav";

const REDIRECT_SECONDS = 10;

const DESTINATION_ICONS: Record<SiteDestination["id"], IconDefinition> = {
  home: faHouse,
  projects: faFolderOpen,
  contact: faEnvelope,
  playground: faFlask,
};

const ASCII_404 = `
  ██╗  ██╗ ██████╗ ██╗  ██╗
  ██║  ██║██╔═████╗██║  ██║
  ███████║██║██╔██║███████║
  ╚════██║████╔╝██║╚════██║
       ██║╚██████╔╝     ██║
       ╚═╝ ╚═════╝      ╚═╝
`;

interface RedirectState {
  remaining: number;
  cancelled: boolean;
  paused: boolean;
  cancel: () => void;
  /** Spread onto the content wrapper so hover/focus pause the countdown. */
  interactionProps: {
    onPointerEnter: () => void;
    onPointerLeave: () => void;
    onFocus: () => void;
    onBlur: () => void;
  };
}

/**
 * Auto-redirect home with visitor control: it pauses while the visitor hovers
 * or focuses the content and can be cancelled outright (WCAG 2.2.1).
 */
function useHomeRedirect(): RedirectState {
  const router = useRouter();
  const [remaining, setRemaining] = useState(REDIRECT_SECONDS);
  const [cancelled, setCancelled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = cancelled || hovered || focused;

  useEffect(() => {
    if (paused) return;
    if (remaining <= 0) {
      router.push("/");
      return;
    }
    const timer = setTimeout(() => setRemaining((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [paused, remaining, router]);

  return {
    remaining,
    cancelled,
    paused,
    cancel: () => setCancelled(true),
    interactionProps: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
    },
  };
}

function redirectLabel({ cancelled, paused, remaining }: RedirectState) {
  if (cancelled) return "Redirect cancelled";
  if (paused) return "Redirect paused";
  return `Redirecting home in ${remaining}s`;
}

export default function NotFoundContent() {
  const { appearance } = usePortfolioAppearance();
  const router = useRouter();
  const hydrated = useHydrated();
  const rawPathname = usePathname();
  const pathname = hydrated ? formatRequestedPath(rawPathname) : "/404";
  const redirect = useHomeRedirect();
  const isRetro = appearance.theme === "retroterminal";

  const viewProps = {
    path: pathname,
    redirect,
    onBack: () => router.back(),
  };

  return (
    <main className="portfolio-page-shell relative flex min-h-screen items-center justify-center px-4 py-16 sm:px-6">
      <div
        className="portfolio-404-enter relative z-10 w-full max-w-5xl"
        {...redirect.interactionProps}
      >
        {isRetro ? (
          <RetroNotFound {...viewProps} />
        ) : (
          <EditorialNotFound {...viewProps} />
        )}
      </div>
      {/* Screen readers get one static message rather than a per-second countdown. */}
      <p className="sr-only" role="status">
        {redirect.cancelled
          ? "Automatic redirect cancelled."
          : `This page was not found. You will be redirected to the homepage in ${REDIRECT_SECONDS} seconds unless you cancel or interact with the page.`}
      </p>
    </main>
  );
}

interface ViewProps {
  path: string;
  redirect: RedirectState;
  onBack: () => void;
}

function RetroNotFound({ path, redirect, onBack }: ViewProps) {
  const elapsed = REDIRECT_SECONDS - redirect.remaining;
  const bar = `${"█".repeat(elapsed)}${"░".repeat(redirect.remaining)}`;

  return (
    <Card padding="none" className="portfolio-card mx-auto max-w-3xl overflow-hidden">
      <div className="flex items-center gap-2 border-b-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] px-4 py-3">
        <span className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[var(--dil-color-danger)]" />
          <span className="h-3 w-3 rounded-full bg-[var(--dil-color-warning)]" />
          <span className="h-3 w-3 rounded-full bg-[var(--dil-color-success)]" />
        </span>
        <span className="portfolio-mono ml-3 text-sm text-[var(--dil-color-primary-text)]">
          terminal@portfolio:~$
        </span>
      </div>

      <div className="portfolio-mono space-y-6 p-5 text-sm md:p-8">
        <pre
          aria-hidden="true"
          className="terminal-glow overflow-x-auto text-xs leading-tight text-[var(--dil-color-primary-text)] md:text-sm"
        >
          {ASCII_404}
        </pre>

        <div className="space-y-1.5 break-all">
          <p>
            <span className="text-[var(--dil-color-primary-text)]">$</span> cd{" "}
            {path}
          </p>
          <h1 className="font-bold text-[var(--dil-color-danger-text)]">
            bash: cd: {path}: No such file or directory
          </h1>
          <p className="text-[var(--dil-color-muted-text)]">
            <span className="text-[var(--dil-color-warning-text)]">
              [WARNING]
            </span>{" "}
            404 — the requested resource does not exist.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--dil-color-muted-text)]">
            <p className="tabular-nums">
              <span className="text-[var(--dil-color-info-text)]">[INFO]</span>{" "}
              {redirectLabel(redirect)}
            </p>
            {!redirect.cancelled ? (
              <Button variant="ghost" size="xs" onClick={redirect.cancel}>
                [kill redirect]
              </Button>
            ) : null}
          </div>
          {!redirect.cancelled ? (
            <p
              aria-hidden="true"
              className="tracking-tighter text-[var(--dil-color-primary-text)]"
            >
              [{bar}]
            </p>
          ) : null}
        </div>

        <div className="border-t-2 border-[var(--dil-color-border)] pt-5">
          <p className="mb-2 text-[var(--dil-color-primary-text)]">
            $ ls available-commands/
          </p>
          <ul className="space-y-0.5">
            {SITE_DESTINATIONS.map((destination) => (
              <li key={destination.id}>
                <Link
                  href={destination.href}
                  className="group inline-flex min-h-11 flex-wrap items-center gap-x-2 rounded-sm text-[var(--dil-color-info-text)] hover:text-[var(--dil-color-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
                >
                  <span aria-hidden="true">›</span>
                  <span className="underline-offset-4 group-hover:underline">
                    {destination.command}
                  </span>
                  <span className="text-xs text-[var(--dil-color-muted-text)]">
                    ({destination.hint})
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onBack}
                className="group inline-flex min-h-11 cursor-pointer flex-wrap items-center gap-x-2 rounded-sm text-[var(--dil-color-info-text)] hover:text-[var(--dil-color-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
              >
                <span aria-hidden="true">›</span>
                <span className="underline-offset-4 group-hover:underline">
                  cd ..
                </span>
                <span className="text-xs text-[var(--dil-color-muted-text)]">
                  (Go back)
                </span>
              </button>
            </li>
          </ul>
        </div>

        <p aria-hidden="true" className="flex items-center gap-1">
          <span className="text-[var(--dil-color-primary-text)]">$</span>
          <span className="portfolio-404-cursor ml-1 inline-block h-4 w-2 bg-[var(--dil-color-primary)]" />
        </p>
      </div>
    </Card>
  );
}

function EditorialNotFound({ path, redirect, onBack }: ViewProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
      <p
        aria-hidden="true"
        className="portfolio-404-numeral text-center text-[clamp(7rem,26vw,16rem)] lg:text-left"
      >
        404
      </p>

      <div className="space-y-8">
        <div className="space-y-4">
          <Badge variant="outline" className="max-w-full">
            <span className="portfolio-mono truncate normal-case tracking-normal">
              {path}
            </span>
          </Badge>
          <h1 className="portfolio-heading text-3xl font-bold tracking-tight sm:text-5xl">
            This page doesn&apos;t exist
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--dil-color-muted-text)] sm:text-lg">
            The link may be broken, or the page may have moved. Pick a place to
            continue from below.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {SITE_DESTINATIONS.map((destination) => (
            <li key={destination.id}>
              <Link
                href={destination.href}
                className="group block h-full rounded-[var(--dil-radius-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
              >
                <Card className="portfolio-card portfolio-card-interactive portfolio-404-destination flex h-full items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--dil-radius-sm)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-primary-text)]"
                  >
                    <FontAwesomeIcon
                      icon={DESTINATION_ICONS[destination.id]}
                      className="h-4 w-4"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="portfolio-heading block font-bold">
                      {destination.label}
                    </span>
                    <span className="block text-sm text-[var(--dil-color-muted-text)]">
                      {destination.hint}
                    </span>
                  </span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--dil-color-muted-text)] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Card>
              </Link>
            </li>
          ))}
        </ul>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" size="sm" onClick={onBack}>
                <FontAwesomeIcon icon={faArrowLeft} className="h-3.5 w-3.5" />
                <span>Go back</span>
              </Button>
              {!redirect.cancelled ? (
                <Button variant="ghost" size="sm" onClick={redirect.cancel}>
                  Cancel redirect
                </Button>
              ) : null}
            </div>
            <span className="text-sm tabular-nums text-[var(--dil-color-muted-text)]">
              {redirectLabel(redirect)}
            </span>
          </div>
          {!redirect.cancelled ? (
            <Progress
              size="sm"
              label="Time until redirect to the homepage"
              value={REDIRECT_SECONDS - redirect.remaining}
              max={REDIRECT_SECONDS}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
