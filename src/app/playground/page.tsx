"use client";

import Link from "next/link";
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
import PlaygroundShell from "./components/PlaygroundShell";

const playgroundLinks = [
  {
    name: "Clock Playground",
    url: "/playground/clock",
    icon: faClock,
    category: "Utility",
  },
  {
    name: "Favicon Test",
    url: "/playground/favicon-test",
    icon: faImage,
    category: "Tool",
  },
  {
    name: "IP Checker",
    url: "/playground/ip-checker",
    icon: faGlobe,
    category: "Network",
  },
  {
    name: "Trial Input Box",
    url: "/playground/trial-input-box",
    icon: faSquare,
    category: "UI Lab",
  },
  {
    name: "Simple AI Agent",
    url: "/playground/simple-ai-agent",
    icon: faRobot,
    category: "AI",
  },
  {
    name: "Chat Room",
    url: "/playground/chat-room",
    icon: faComments,
    category: "Realtime",
  },
  {
    name: "HTML Viewer",
    url: "/playground/html-viewer",
    icon: faFileCode,
    category: "Editor",
  },
  {
    name: "LLM Token Counter",
    url: "/playground/llm-token-counter",
    icon: faCalculator,
    category: "AI Tool",
  },
  {
    name: "Format Converter",
    url: "/playground/format-converter",
    icon: faArrowsRotate,
    category: "Data",
  },
  {
    name: "Code Test",
    url: "/playground/code-test",
    icon: faLaptopCode,
    category: "Editor",
  },
  {
    name: "Secret Generator",
    url: "/playground/secret-generator",
    icon: faLock,
    category: "Security",
  },
  {
    name: "Easter Egg Hunt",
    url: "/playground/easter-egg-game",
    icon: faGift,
    category: "Game",
  },
  {
    name: "Bingo Game",
    url: "/playground/bingo-game",
    icon: faBorderAll,
    category: "Game",
  },
] as const;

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
          {playgroundLinks.map((link, index) => (
            <Link
              key={link.url}
              href={link.url}
              className="group block rounded-[var(--dil-radius-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            >
              <Card
                padding="none"
                className="portfolio-card portfolio-card-interactive p-4 flex items-center gap-4 h-full group-hover:-translate-y-0.5"
              >
                <span className="portfolio-mono text-xs font-bold text-[var(--dil-color-muted-text)] w-6 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="w-9 h-9 rounded-[var(--dil-radius-sm)] bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] flex items-center justify-center shrink-0">
                  <FontAwesomeIcon
                    icon={link.icon}
                    className="text-base text-[var(--dil-color-primary-text)]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`font-semibold text-sm text-[var(--dil-color-text)] group-hover:text-[var(--dil-color-primary-text)] truncate ${
                      isRetro ? "uppercase tracking-wide" : ""
                    }`}
                  >
                    {link.name}
                  </p>
                  <div className="mt-1">
                    <Badge
                      variant="outline"
                      className="text-[10px] normal-case tracking-normal"
                    >
                      {link.category}
                    </Badge>
                  </div>
                </div>

                <span
                  className="text-[var(--dil-color-muted-text)] group-hover:text-[var(--dil-color-primary-text)] font-bold shrink-0"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </Card>
            </Link>
          ))}
        </div>

        <Alert variant="info" title={isRetro ? "[INFO]" : "Experimental Lab"} className="mt-8 text-xs">
          These tools and mini-apps are interactive experiments and prototypes.
          Some features (like the AI Agent and Chat Room) connect to optional
          external APIs configured in your environment.
        </Alert>
      </PlaygroundShell>
      <HoloHelp />
    </>
  );
}
