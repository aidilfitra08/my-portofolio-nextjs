"use client";

import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faFlask,
  faFolderOpen,
  faHouse,
  faPlay,
  faShieldHalved,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Alert, Badge, Button, Card } from "dil-ui";
import Link from "next/link";
import { useState } from "react";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import { useHydrated } from "@/hooks/useHydrated";
import { FAKE_CREDENTIALS, RICKROLL_VIDEO_URL } from "@/lib/honeypot";
import { SITE_DESTINATIONS } from "@/lib/site-nav";

const RICKROLL_LYRICS = [
  "Never gonna give you up",
  "Never gonna let you down",
  "Never gonna run around and desert you",
  "Never gonna make you cry",
  "Never gonna say goodbye",
] as const;

const RECOVERY_LINKS = SITE_DESTINATIONS.filter(
  (destination) => destination.id !== "contact"
);

const RECOVERY_ICONS = {
  home: faHouse,
  projects: faFolderOpen,
  playground: faFlask,
} as const;

function BrowserTime() {
  const [currentTime] = useState(() => new Date().toLocaleTimeString());
  return <>{currentTime}</>;
}

function SecurityTrainingVideo({ isRetro }: { isRetro: boolean }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-[var(--dil-radius-md)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-ink)]">
        <iframe
          className="h-full w-full"
          src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
          title="Official Security Training Video (Rick Astley - Never Gonna Give You Up)"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 rounded-[var(--dil-radius-md)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-5 sm:flex-row sm:items-center sm:p-6">
      <div className="space-y-1">
        <p className="portfolio-mono text-xs font-semibold uppercase tracking-wider text-[var(--dil-color-danger-text)]">
          {isRetro ? "$ ./play_training_video.sh" : "Mandatory Security Briefing"}
        </p>
        <p className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)]">
          Watch the official credential recovery guide
        </p>
        <p className="text-sm text-[var(--dil-color-muted-text)]">
          Click to load the embedded video (no unsolicited autoplay).
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <Button variant="primary" size="sm" onClick={() => setPlaying(true)}>
          <FontAwesomeIcon icon={faPlay} className="h-3.5 w-3.5" />
          <span>{isRetro ? "[PLAY_BRIEFING]" : "Play briefing"}</span>
        </Button>
        <Button
          as="a"
          href={RICKROLL_VIDEO_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="sm"
          aria-label="Open Rick Astley video on YouTube (opens in new tab)"
        >
          <span>YouTube</span>
          <FontAwesomeIcon
            icon={faArrowUpRightFromSquare}
            className="h-3 w-3"
          />
        </Button>
      </div>
    </div>
  );
}

interface RickrolledContentProps {
  probedPath?: string;
}

export default function RickrolledContent({
  probedPath,
}: RickrolledContentProps) {
  const { appearance } = usePortfolioAppearance();
  const hydrated = useHydrated();
  const isRetro = appearance.theme === "retroterminal";
  const displayTarget = probedPath ?? "/.env";

  return (
    <main
      className="portfolio-page-shell relative flex min-h-screen items-center justify-center px-4 py-14 sm:px-6"
      data-honeypot="rickrolled"
    >
      <div className="portfolio-404-enter relative z-10 w-full max-w-5xl">
        {isRetro ? (
          <RetroHoneypot
            displayTarget={displayTarget}
            probedPath={probedPath}
            hydrated={hydrated}
          />
        ) : (
          <EditorialHoneypot
            displayTarget={displayTarget}
            probedPath={probedPath}
            hydrated={hydrated}
          />
        )}
      </div>
    </main>
  );
}

interface HoneypotViewProps {
  displayTarget: string;
  probedPath?: string;
  hydrated: boolean;
}

function RetroHoneypot({
  displayTarget,
  probedPath,
  hydrated,
}: HoneypotViewProps) {
  return (
    <Card
      padding="none"
      className="portfolio-card mx-auto max-w-4xl overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[var(--dil-color-danger)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--dil-color-warning)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--dil-color-success)]" />
          </span>
          <span className="portfolio-mono text-sm text-[var(--dil-color-danger-text)]">
            <FontAwesomeIcon
              icon={faTerminal}
              className="mr-2"
              aria-hidden="true"
            />
            security@portfolio:/honeypot
          </span>
        </div>
        <Badge variant="outline">HTTP 418 · RICKROLLED</Badge>
      </div>

      <div className="portfolio-mono space-y-6 p-5 text-sm md:p-8">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-danger-text)]"
          >
            <FontAwesomeIcon icon={faShieldHalved} className="h-6 w-6" />
          </span>
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--dil-color-danger-text)]">
              [HONEYPOT_TRIGGERED · 418_RICKROLLED]
            </p>
            <h1 className="portfolio-heading terminal-glow text-2xl font-bold text-[var(--dil-color-text)] sm:text-4xl">
              NICE TRY — ACCESS DENIED
            </h1>
            <p className="text-[var(--dil-color-muted-text)]">
              {probedPath
                ? `You (or your scanner) requested ${probedPath}. There are no secrets here.`
                : "You found the honeypot trap for snooping browsers and automated scanners."}
            </p>
          </div>
        </div>

        <Alert variant="warning" title="Honeypot Decoy Active">
          No real credentials live on this route. Bots probing sensitive files
          receive a fake 418 decoy directly; humans get a classic anthem.
        </Alert>

        <div className="space-y-1.5 rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4 break-all">
          <p>
            <span className="text-[var(--dil-color-warning-text)]">$</span> sudo
            cat {displayTarget}
          </p>
          <p className="pl-4 text-[var(--dil-color-muted-text)]">
            [sudo] password for visitor: ********
          </p>
          <p className="pl-4 font-bold text-[var(--dil-color-danger-text)]">
            [ERROR] Authentication failed — decoy payload dispatched.
          </p>
          <p className="pl-4 text-[var(--dil-color-success-text)]">
            &gt; Nice try, friend. Enjoy the credentials below:
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--dil-color-primary-text)]">
              $ cat decoy.env
            </p>
            <dl className="space-y-1 text-xs">
              {FAKE_CREDENTIALS.map(({ key, value }) => (
                <div key={key} className="break-all">
                  <dt className="inline font-bold text-[var(--dil-color-secondary-text)]">
                    {key}
                  </dt>
                  <span className="text-[var(--dil-color-muted-text)]">=</span>
                  <dd className="inline text-[var(--dil-color-text)]">
                    &quot;{value}&quot;
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--dil-color-primary-text)]">
              $ cat anthem.txt
            </p>
            <ul className="space-y-1 text-xs text-[var(--dil-color-info-text)]">
              {RICKROLL_LYRICS.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <SecurityTrainingVideo isRetro />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--dil-color-border)] pt-5">
          <div className="flex flex-wrap items-center gap-2">
            {RECOVERY_LINKS.map((destination) => (
              <Button
                key={destination.id}
                as={Link}
                href={destination.href}
                variant={destination.id === "home" ? "primary" : "outline"}
                size="sm"
              >
                <span>[{destination.command}]</span>
              </Button>
            ))}
          </div>
          <p className="text-xs text-[var(--dil-color-muted-text)]">
            <span className="text-[var(--dil-color-danger-text)]">[!]</span>{" "}
            Logged at {hydrated ? <BrowserTime /> : "--:--:--"} ·{" "}
            <span className="font-bold text-[var(--dil-color-success-text)]">
              STATUS: TROLLED
            </span>
          </p>
        </div>
      </div>
    </Card>
  );
}

function EditorialHoneypot({
  displayTarget,
  probedPath,
  hydrated,
}: HoneypotViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
        <p
          aria-hidden="true"
          className="portfolio-404-numeral text-center text-[clamp(6.5rem,24vw,14rem)] lg:text-left"
        >
          418
        </p>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Honeypot · Rickrolled</Badge>
            <Badge variant="outline" className="max-w-full">
              <span className="portfolio-mono truncate normal-case tracking-normal">
                {displayTarget}
              </span>
            </Badge>
          </div>
          <h1 className="portfolio-heading text-3xl font-bold tracking-tight sm:text-5xl">
            Nice try — no secrets here
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--dil-color-muted-text)] sm:text-lg">
            {probedPath
              ? `You tried to snoop on ${probedPath}. That path is a decoy trap for curious humans and automated vulnerability scanners.`
              : "You landed on the security honeypot trap built for curious humans and automated scanners probing for secret files."}
          </p>
        </div>
      </div>

      <Alert variant="warning" title="Status: Officially Trolled (HTTP 418)">
        Real visitors get the full themed gag; bots and CLI scanners probing
        sensitive files get a machine-readable fake 418 decoy with{" "}
        <code className="portfolio-mono">X-Honeypot: rickrolled</code> headers.
      </Alert>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card padding="lg" className="portfolio-card space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="portfolio-heading text-lg font-bold">
              Top-Secret Decoy Credentials
            </h2>
            <Badge variant="outline">100% Fake</Badge>
          </div>
          <dl className="portfolio-mono space-y-2 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4 text-xs sm:text-sm">
            {FAKE_CREDENTIALS.map(({ key, value }) => (
              <div key={key} className="break-all">
                <dt className="inline font-bold text-[var(--dil-color-primary-text)]">
                  {key}
                </dt>
                <span className="text-[var(--dil-color-muted-text)]">=</span>
                <dd className="inline text-[var(--dil-color-text)]">
                  &quot;{value}&quot;
                </dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card padding="lg" className="portfolio-card flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="portfolio-heading text-lg font-bold">
                Incident Anthem
              </h2>
              <Badge variant="secondary">Classic 1987</Badge>
            </div>
            <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--dil-color-muted-text)]">
              {RICKROLL_LYRICS.map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--dil-color-primary)]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="portfolio-mono border-t border-[var(--dil-color-border)] pt-3 text-xs text-[var(--dil-color-muted-text)]">
            Incident logged at {hydrated ? <BrowserTime /> : "--:--:--"} ·
            System Status:{" "}
            <span className="font-bold text-[var(--dil-color-success-text)]">
              TROLLED
            </span>
          </p>
        </Card>
      </div>

      <SecurityTrainingVideo isRetro={false} />

      <div className="grid gap-3 sm:grid-cols-3">
        {RECOVERY_LINKS.map((destination) => (
          <Link
            key={destination.id}
            href={destination.href}
            className="group block rounded-[var(--dil-radius-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
          >
            <Card className="portfolio-card portfolio-card-interactive portfolio-404-destination flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--dil-radius-sm)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-primary-text)]"
              >
                <FontAwesomeIcon
                  icon={
                    RECOVERY_ICONS[
                      destination.id as keyof typeof RECOVERY_ICONS
                    ]
                  }
                  className="h-4 w-4"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="portfolio-heading block font-bold">
                  {destination.label}
                </span>
                <span className="block text-xs text-[var(--dil-color-muted-text)]">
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
        ))}
      </div>
    </div>
  );
}
