"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faLocationDot,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import {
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
import PDFViewer from "@/components/shared/PDFViewer";
import SafeRichText from "@/components/shared/SafeRichText";

import type { HeaderData } from "@/lib/portfolio-types";

const INITIAL_TERMINAL_LINES: TerminalLine[] = [
  { type: "system", text: "Type 'help' to see available commands." },
  { type: "command", text: "whoami" },
  { type: "output", text: "Aidil Fitra" },
  { type: "command", text: "ls skills/" },
  {
    type: "output",
    text: "• Java (Spring Boot)  • Go  • Node.js  • React.js  • Next.js  • PostgreSQL  • MySQL  • Docker",
  },
  { type: "command", text: "cat status.txt" },
  { type: "output", text: "► Ready for new challenges" },
  { type: "output", text: "► Open to collaboration" },
  { type: "output", text: "► Building the future" },
];

export default function HeroSection({
  data,
}: {
  data: { header?: HeaderData } | null;
}) {
  const [commandInput, setCommandInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>(
    () => INITIAL_TERMINAL_LINES
  );
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const draftCommand = useRef("");
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  const headerData: HeaderData = data?.header || {
    greeting: "Hello,",
    name: "Aidil",
    title: "Computer Science Graduate",
    description:
      "I'm a Computer Science graduate with experience in backend, web, and mobile development. Skilled in technologies like Laravel, Flutter, Node.js, React, Next.js, Golang, MySQL, and MongoDB.",
    location: "Indonesia",
  };
  const fullText = headerData.title;
  const cvUrl = headerData.cvUrl || "/data/cv.pdf";

  const appendLines = (...entries: TerminalLine[]) => {
    setTerminalLines((prev) => [...prev, ...entries]);
  };

  const handleCvOpenChange = (open: boolean) => {
    setCvModalOpen(open);
    if (!open) {
      requestAnimationFrame(() => {
        terminalInputRef.current?.focus();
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
        { type: "output", text: headerData?.name || "Aidil Fitra" }
      );
      return;
    }

    if (lower === "ls skills" || lower === "ls skills/") {
      appendLines(
        { type: "command", text: normalizedCmd },
        {
          type: "output",
          text: "• Java (Spring Boot)  • Go  • Node.js  • React.js  • Next.js  • PostgreSQL  • MySQL  • Docker",
        }
      );
      return;
    }

    if (lower === "status" || lower === "cat status.txt") {
      appendLines(
        { type: "command", text: normalizedCmd },
        { type: "output", text: "► Ready for new challenges" },
        { type: "output", text: "► Open to collaboration" },
        { type: "output", text: "► Building the future" }
      );
      return;
    }

    if (lower === "cv" || lower === "show-cv") {
      appendLines(
        { type: "command", text: normalizedCmd },
        { type: "output", text: "Opening CV viewer..." }
      );
      setCvModalOpen(true);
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
      className="relative py-12 md:py-20 px-4 overflow-hidden scroll-mt-20"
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

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Main content */}
          <div className="space-y-6 min-w-0">
            <div className="portfolio-mono flex items-center gap-2 text-[var(--dil-color-primary-text)] mb-4">
              <FontAwesomeIcon icon={faTerminal} className="text-lg" />
              <span className="text-sm">~/portfolio $</span>
              <span className="text-sm animate-pulse">
                cat introduction.txt
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="portfolio-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="block text-[var(--dil-color-text)]">
                  {headerData?.greeting || "Hello,"}
                </span>
                <span className="block mt-2">
                  <span className="text-[var(--dil-color-text)]">I am </span>
                  <span className="text-[var(--dil-color-primary-text)] portfolio-brand-accent terminal-glow">
                    {headerData?.name || "Aidil"}
                  </span>
                </span>
              </h1>

              <div className="text-xl md:text-2xl text-[var(--dil-color-secondary-text)] font-medium min-h-8 flex items-center gap-2 max-w-full overflow-hidden">
                <FontAwesomeIcon icon={faCode} className="text-lg shrink-0" />
                <Typewriter
                  text={fullText}
                  duration={Math.max(1.2, fullText.length * 0.08)}
                  style={{ width: `${fullText.length}ch` }}
                  className="text-[var(--dil-color-secondary-text)] max-w-full"
                />
              </div>
            </div>

            <Card
              padding="none"
              className="portfolio-card border-l-4 border-l-[var(--dil-color-primary)] p-6"
            >
              <div className="flex items-start gap-2 text-base md:text-lg leading-relaxed text-[var(--dil-color-text)]">
                <span
                  className="text-[var(--dil-color-primary-text)] font-bold portfolio-mono shrink-0"
                  aria-hidden="true"
                >
                  &gt;&gt;
                </span>
                <SafeRichText
                  content={
                    headerData?.description ||
                    "I'm a Computer Science graduate with experience in backend, web, and mobile development. Skilled in technologies like Laravel, Flutter, Node.js, React, Next.js, Golang, MySQL, and MongoDB."
                  }
                  className="min-w-0 flex-1"
                />
              </div>
            </Card>

            <div className="flex items-center gap-2 text-sm text-[var(--dil-color-muted-text)]">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-[var(--dil-color-danger-text)]"
              />
              <span>{headerData?.location || "Indonesia"}</span>
            </div>
          </div>

          {/* Right side - Interactive terminal display with CV viewer */}
          <div className="hidden lg:block">
            <Dialog open={cvModalOpen} onOpenChange={handleCvOpenChange}>
              <Terminal
                terminalTitle="terminal@aidil"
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
                      Interactive PDF preview of {headerData?.name || "Aidil"}
                      &apos;s CV with a direct link to open the PDF.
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
                    fileName={`${headerData?.name || "CV"} - CV`}
                    className="h-full"
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
