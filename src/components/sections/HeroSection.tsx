"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCode,
  faFileLines,
  faLocationDot,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Terminal,
  Typewriter,
  type TerminalLine,
} from "dil-ui";
import {
  usePortfolioAppearance,
  usePortfolioLocale,
} from "@/components/providers/PortfolioThemeProvider";
import PDFViewer from "@/components/shared/PDFViewer";
import SafeRichText from "@/components/shared/SafeRichText";

import type { HeaderData, Skill } from "@/lib/portfolio-types";

function deriveCoreStack(
  headerHighlights?: string[],
  skills?: Skill[]
): string[] {
  if (headerHighlights && headerHighlights.length > 0) {
    return headerHighlights;
  }
  const fromSkills = (skills ?? []).flatMap((group) => group.items).slice(0, 8);
  return fromSkills;
}

function buildInitialTerminalLines(
  headerData: HeaderData,
  coreStack: string[]
): TerminalLine[] {
  const stackLine =
    coreStack.length > 0
      ? coreStack.map((item) => `• ${item}`).join("  ")
      : "• Software Engineering";
  const statusText = headerData.availability || "Open to collaboration";
  const focusText = headerData.focus || headerData.title;

  return [
    { type: "system", text: "Type 'help' to see available commands." },
    { type: "command", text: "whoami" },
    { type: "output", text: headerData.name },
    { type: "command", text: "ls skills/" },
    { type: "output", text: stackLine },
    { type: "command", text: "cat status.txt" },
    { type: "output", text: `► ${statusText}` },
    ...(focusText ? [{ type: "output" as const, text: `► Focus: ${focusText}` }] : []),
  ];
}

export default function HeroSection({
  data,
}: {
  data: { header?: HeaderData; skills?: Skill[] } | null;
}) {
  const { appearance } = usePortfolioAppearance();
  const { t } = usePortfolioLocale();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  const headerData: HeaderData = useMemo(
    () =>
      data?.header || {
        greeting: "Hello,",
        name: "Aidil",
        title: "Backend Software Engineer",
        description:
          "Software engineer experienced in backend, web, and full-stack development.",
        location: "Indonesia",
        availability: "Open to collaboration",
        focus: "Backend & Enterprise APIs",
        strengths: "SQL Tuning · Async Services · Observability",
      },
    [data?.header]
  );

  const coreStack = useMemo(
    () => deriveCoreStack(headerData.highlights, data?.skills),
    [headerData.highlights, data?.skills]
  );

  const [commandInput, setCommandInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>(() =>
    buildInitialTerminalLines(headerData, coreStack)
  );
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const draftCommand = useRef("");
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [showConsoleInModernTheme, setShowConsoleInModernTheme] =
    useState(false);
  const cvOpenedFromTerminal = useRef(false);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const cvTriggerRef = useRef<HTMLButtonElement>(null);

  const fullText = headerData.title;
  const cvUrl = headerData.cvUrl || "/data/cv.pdf";
  const availabilityLabel = headerData.availability?.trim() || "Open to collaboration";
  const focusLabel = headerData.focus?.trim() || headerData.title;
  const strengthsLabel = headerData.strengths?.trim();

  const appendLines = (...entries: TerminalLine[]) => {
    setTerminalLines((prev) => [...prev, ...entries]);
  };

  const openCvViewer = (fromTerminal: boolean) => {
    cvOpenedFromTerminal.current = fromTerminal;
    setCvModalOpen(true);
  };

  const handleCvOpenChange = (open: boolean) => {
    setCvModalOpen(open);
    if (!open) {
      requestAnimationFrame(() => {
        if (cvOpenedFromTerminal.current && terminalInputRef.current) {
          terminalInputRef.current.focus();
        } else {
          cvTriggerRef.current?.focus();
        }
      });
    }
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const normalizedCmd = cmd.startsWith("$") ? cmd.slice(1).trim() : cmd;
    setHistory((h) => [...h, cmd]);
    setHistoryIndex(null);
    draftCommand.current = "";

    const lower = cmd.toLowerCase();

    const suspiciousPatterns = [
      /\brm\b/,
      /\brmdir\b/,
      /\bdel\b/,
      /shutdown/,
      /reboot/,
      /mkfs/,
      /dd\s+if=/,
      /: \(\) \{ \}/,
      /\bsudo\b/,
      /\bchmod\s+777/,
      /\bchown\b/,
      /\bmv\s+\//,
      /\bformat\b/,
    ];
    const isSuspicious = suspiciousPatterns.some((p) => p.test(lower));
    if (isSuspicious) {
      appendLines(
        { type: "command", text: normalizedCmd },
        {
          type: "output",
          text: "Gotcha! Suspicious command detected — nice try. No self‑destructs here; this terminal is sandboxed.",
        }
      );
      return;
    }

    if (lower === "clear") {
      setTerminalLines([]);
      return;
    }

    if (lower === "help") {
      appendLines(
        { type: "command", text: normalizedCmd },
        { type: "output", text: "Available commands:" },
        { type: "output", text: "  help         - Show this help" },
        { type: "output", text: "  whoami       - Show user" },
        { type: "output", text: "  ls skills    - List skills" },
        { type: "output", text: "  status       - Show status" },
        { type: "output", text: "  cv           - Open CV viewer" },
        { type: "output", text: "  clear        - Clear terminal" }
      );
      return;
    }

    if (lower === "whoami") {
      appendLines(
        { type: "command", text: normalizedCmd },
        { type: "output", text: headerData.name || "Aidil" }
      );
      return;
    }

    if (lower === "ls skills" || lower === "ls skills/") {
      appendLines(
        { type: "command", text: normalizedCmd },
        {
          type: "output",
          text:
            coreStack.length > 0
              ? coreStack.map((item) => `• ${item}`).join("  ")
              : "No skills configured yet.",
        }
      );
      return;
    }

    if (lower === "status" || lower === "cat status.txt") {
      appendLines(
        { type: "command", text: normalizedCmd },
        { type: "output", text: `► ${availabilityLabel}` },
        ...(focusLabel ? [{ type: "output" as const, text: `► Focus: ${focusLabel}` }] : []),
        ...(strengthsLabel
          ? [{ type: "output" as const, text: `► Strengths: ${strengthsLabel}` }]
          : [])
      );
      return;
    }

    if (lower === "cv" || lower === "show-cv") {
      appendLines(
        { type: "command", text: normalizedCmd },
        { type: "output", text: "Opening CV viewer..." }
      );
      openCvViewer(true);
      return;
    }

    appendLines(
      { type: "command", text: normalizedCmd },
      {
        type: "output",
        text: `Command not found: ${cmd}. Type 'help' for available commands.`,
      }
    );
  };

  const handleCommandSubmit = (value: string) => {
    runCommand(value);
    setCommandInput("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    if (!history.length) return;
    e.preventDefault();

    if (e.key === "ArrowUp") {
      if (historyIndex === null) draftCommand.current = commandInput;
      const next = Math.max(0, (historyIndex ?? history.length) - 1);
      setHistoryIndex(next);
      setCommandInput(history[next] ?? "");
    } else if (historyIndex !== null) {
      const next = historyIndex + 1;
      setHistoryIndex(next < history.length ? next : null);
      setCommandInput(history[next] ?? draftCommand.current);
    }
  };

  return (
    <header
      className="relative py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20"
      id="about-me"
    >
      {/* Retro grid background (retroterminal theme only) */}
      <div
        className="portfolio-retro-only absolute inset-0 opacity-10 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(var(--dil-effect-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--dil-effect-grid) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <Dialog open={cvModalOpen} onOpenChange={handleCvOpenChange}>
        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column - Hero Copy & Actions */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              {/* Theme-authentic eyebrow */}
              {isRetro ? (
                <div className="portfolio-mono flex items-center gap-2 text-[var(--dil-color-primary-text)]">
                  <FontAwesomeIcon icon={faTerminal} className="text-base" />
                  <span className="text-sm">~/portfolio $</span>
                  <span className="text-sm animate-pulse">
                    cat introduction.txt
                  </span>
                </div>
              ) : isBrutalist ? (
                <div className="inline-flex items-center gap-2">
                  <Badge variant="primary">
                    {`PORTFOLIO // ${(headerData.location || "Indonesia").toUpperCase()}`}
                  </Badge>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] text-xs font-medium text-[var(--dil-color-muted-text)]">
                  <span
                    className="w-2 h-2 rounded-full bg-[var(--dil-color-success)]"
                    aria-hidden="true"
                  />
                  <span>
                    {availabilityLabel} &middot;{" "}
                    {headerData.location || "Indonesia"}
                  </span>
                </div>
              )}

              {/* Display Heading & Role */}
              <div className="space-y-3">
                <h1 className="portfolio-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
                  <span className="block text-[var(--dil-color-text)]">
                    {headerData.greeting || "Hello,"}
                  </span>
                  <span className="block mt-2">
                    <span className="text-[var(--dil-color-text)]">I am </span>
                    <span className="text-[var(--dil-color-primary-text)] portfolio-brand-accent terminal-glow">
                      {headerData.name || "Aidil"}
                    </span>
                  </span>
                </h1>

                {isRetro ? (
                  <div className="text-xl md:text-2xl text-[var(--dil-color-secondary-text)] font-medium min-h-8 flex items-center gap-2 max-w-full overflow-hidden">
                    <FontAwesomeIcon icon={faCode} className="text-lg shrink-0" />
                    <Typewriter
                      text={fullText}
                      duration={Math.max(1.2, fullText.length * 0.08)}
                      className="text-[var(--dil-color-secondary-text)]"
                    />
                  </div>
                ) : (
                  <p className="text-xl md:text-2xl font-semibold text-[var(--dil-color-secondary-text)]">
                    {fullText}
                  </p>
                )}
              </div>

              {/* Bio Surface */}
              <Card
                padding="none"
                className={`portfolio-card p-6 ${
                  isRetro ? "border-l-4 border-l-[var(--dil-color-primary)]" : ""
                }`}
              >
                <div className="flex items-start gap-2 text-base md:text-lg leading-relaxed text-[var(--dil-color-text)]">
                  {isRetro ? (
                    <span
                      className="text-[var(--dil-color-primary-text)] font-bold portfolio-mono shrink-0"
                      aria-hidden="true"
                    >
                      &gt;&gt;
                    </span>
                  ) : null}
                  <SafeRichText
                    content={headerData.description}
                    className="min-w-0 flex-1"
                  />
                </div>
              </Card>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  ref={cvTriggerRef}
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => openCvViewer(false)}
                  className="font-semibold"
                >
                  <FontAwesomeIcon icon={faFileLines} className="w-4 h-4" />
                  <span>{t.heroViewCv}</span>
                </Button>
                <Button
                  as="a"
                  variant="outline"
                  size="md"
                  href="#projects"
                  className="font-semibold"
                >
                  <span>{t.heroSelectedProjects}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
                </Button>
                <div className="inline-flex items-center gap-2 text-sm text-[var(--dil-color-muted-text)] ml-1">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-[var(--dil-color-danger-text)]"
                  />
                  <span>{headerData.location || "Indonesia"}</span>
                </div>
              </div>
            </div>

            {/* Right column - Theme-authentic visual panel */}
            <div className="hidden lg:block lg:col-span-5">
              {isRetro || showConsoleInModernTheme ? (
                <div className="space-y-3">
                  <Terminal
                    terminalTitle={`terminal@${(headerData.name || "aidil").toLowerCase().replace(/\s+/g, "-")}`}
                    lines={terminalLines}
                    maxHeight={420}
                    followOutput
                    command={commandInput}
                    onCommandChange={setCommandInput}
                    onCommandSubmit={handleCommandSubmit}
                    placeholder="Type a command (try 'help')"
                    inputProps={{
                      ref: terminalInputRef,
                      onKeyDown,
                      "aria-label": "terminal-input",
                    }}
                    className="portfolio-card portfolio-mono shadow-2xl crt-effect"
                  />
                  {!isRetro ? (
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => setShowConsoleInModernTheme(false)}
                      >
                        Back to Profile Summary
                      </Button>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Card padding="none" className="portfolio-card p-6 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--dil-color-border)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar
                        size="md"
                        src={headerData.avatarUrl || undefined}
                        alt={headerData.name || "Profile"}
                        fallback={(headerData.name || "AF").slice(0, 2).toUpperCase()}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                          {isBrutalist ? "PROFILE // AT A GLANCE" : t.heroSnapshotLabel}
                        </p>
                        <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)] mt-0.5 leading-tight">
                          {t.heroSnapshotHeading}
                        </h2>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="normal-case tracking-normal shrink-0"
                    >
                      {availabilityLabel}
                    </Badge>
                  </div>

                  <dl className="space-y-3 text-sm">
                    {focusLabel ? (
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-[var(--dil-color-muted-text)] shrink-0">
                          {t.heroFocus}
                        </dt>
                        <dd className="font-semibold text-[var(--dil-color-text)] text-right">
                          {focusLabel}
                        </dd>
                      </div>
                    ) : null}
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-[var(--dil-color-muted-text)] shrink-0">
                        {t.heroBase}
                      </dt>
                      <dd className="font-semibold text-[var(--dil-color-text)] text-right">
                        {headerData.location || "Indonesia"}
                      </dd>
                    </div>
                    {strengthsLabel ? (
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-[var(--dil-color-muted-text)] shrink-0">
                          {t.heroStrengths}
                        </dt>
                        <dd className="font-semibold text-[var(--dil-color-text)] text-right">
                          {strengthsLabel}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  {coreStack.length > 0 ? (
                    <div className="space-y-2.5 pt-4 border-t border-[var(--dil-color-border)]">
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--dil-color-muted-text)]">
                        Core Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {coreStack.map((item, idx) => (
                          <Badge
                            key={`${item}-${idx}`}
                            variant="outline"
                            className="normal-case tracking-normal"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="pt-4 border-t border-[var(--dil-color-border)] flex items-center justify-between gap-2">
                    <span className="text-xs text-[var(--dil-color-muted-text)]">
                      Prefer CLI exploration?
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => setShowConsoleInModernTheme(true)}
                    >
                      <FontAwesomeIcon icon={faTerminal} className="w-3 h-3" />
                      <span>Open Console</span>
                    </Button>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Shared CV Viewer Dialog (accessible on both mobile and desktop) */}
        <DialogContent
          showClose={false}
          className="z-[60] bg-[var(--dil-color-surface)] text-[var(--dil-color-text)] w-[calc(100vw-2rem)] max-w-5xl p-0 gap-0 rounded-lg border-2 border-[var(--dil-color-border)] shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--dil-color-border)]">
            <div>
              <DialogTitle className="portfolio-heading text-sm font-semibold text-[var(--dil-color-primary-text)]">
                CV Viewer
              </DialogTitle>
              <DialogDescription className="sr-only">
                Interactive PDF preview of {headerData.name || "Aidil"}&apos;s
                CV with a direct link to open the PDF.
              </DialogDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                as="a"
                variant="outline"
                size="xs"
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open PDF
              </Button>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => handleCvOpenChange(false)}
              >
                Close
              </Button>
            </div>
          </div>
          <div className="h-[70vh] bg-[var(--dil-color-ink)]">
            <PDFViewer
              url={cvUrl}
              fileName={`${headerData.name || "CV"} - CV`}
              className="h-full"
            />
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
