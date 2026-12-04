"use client";

import Link from "next/link";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faBorderAll,
  faCalculator,
  faClock,
  faComments,
  faFileCode,
  faGift,
  faGlobe,
  faImage,
  faLaptopCode,
  faLock,
  faRobot,
  faSquare,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Badge, Card } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import { HoloHelp } from "@/components/shared/HoloHelp";
import {
  PLAYGROUND_MENU_ITEMS,
  type PlaygroundIconKey,
} from "@/lib/playground-links";
import PlaygroundShell from "./components/PlaygroundShell";

const PLAYGROUND_ICONS: Record<PlaygroundIconKey, IconDefinition> = {
  clock: faClock,
  image: faImage,
  globe: faGlobe,
  square: faSquare,
  robot: faRobot,
  comments: faComments,
  fileCode: faFileCode,
  calculator: faCalculator,
  arrowsRotate: faArrowsRotate,
  laptopCode: faLaptopCode,
  lock: faLock,
  gift: faGift,
  borderAll: faBorderAll,
};

export default function PlaygroundIndex() {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  return (
    <>
      <PlaygroundShell
        title="Playground"
        retroTitle="[PLAYGROUND_INDEX]"
        subtitle="Small tools, interactive experiments, and UI prototypes built alongside the portfolio."
        retroCommand="./experimental_projects.list()"
        icon={faTerminal}
        backHref="/"
        backLabel="Return Home"
        maxWidth="4xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PLAYGROUND_MENU_ITEMS.map((link, index) => (
            <Link
              key={link.url}
              href={link.url}
              className="group block h-full w-full cursor-pointer rounded-[var(--dil-radius-md)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            >
              <Card
                padding="none"
                className="portfolio-card portfolio-card-interactive p-4 flex items-center gap-4 h-full w-full cursor-pointer group-hover:-translate-y-0.5 group-active:translate-y-0 group-hover:border-[var(--dil-color-primary)] group-hover:bg-[var(--dil-color-surface-subtle)] motion-reduce:group-hover:translate-y-0"
              >
                <span className="portfolio-mono text-xs font-bold text-[var(--dil-color-muted-text)] group-hover:text-[var(--dil-color-primary-text)] transition-colors w-6 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="w-9 h-9 rounded-[var(--dil-radius-sm)] bg-[var(--dil-color-surface-subtle)] group-hover:bg-[var(--dil-color-surface)] border border-[var(--dil-color-border)] group-hover:border-[var(--dil-color-primary)] transition-colors flex items-center justify-center shrink-0">
                  <FontAwesomeIcon
                    icon={PLAYGROUND_ICONS[link.iconKey]}
                    className="text-base text-[var(--dil-color-primary-text)]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`font-semibold text-sm text-[var(--dil-color-text)] group-hover:text-[var(--dil-color-primary-text)] transition-colors truncate ${
                      isRetro ? "uppercase tracking-wide" : ""
                    }`}
                  >
                    {link.name}
                  </p>
                  <div className="mt-1">
                    <Badge
                      variant="outline"
                      className="text-[10px] normal-case tracking-normal cursor-pointer"
                    >
                      {link.category}
                    </Badge>
                  </div>
                </div>

                <span
                  className="text-[var(--dil-color-muted-text)] group-hover:text-[var(--dil-color-primary-text)] font-bold shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </Card>
            </Link>
          ))}
        </div>

        <Alert
          variant="info"
          title={isRetro ? "[INFO]" : "Experimental Lab"}
          className="mt-8 text-xs"
        >
          These tools and mini-apps are interactive experiments and prototypes.
          Some features (like the AI Agent and Chat Room) connect to optional
          external APIs configured in your environment.
        </Alert>
      </PlaygroundShell>
      <HoloHelp />
    </>
  );
}
