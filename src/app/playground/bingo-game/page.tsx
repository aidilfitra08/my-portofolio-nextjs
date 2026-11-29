"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBorderAll,
  faCheck,
  faPalette,
  faRotateRight,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Badge, Button, Card, Label, Select, Spinner } from "dil-ui";

import { loadPortfolioData } from "@/lib/portfolio";
import { BINGO_THEMES, buildBingoBoard, getWinningLine } from "@/lib/bingo";
import PlaygroundShell from "../components/PlaygroundShell";

type BingoData = {
  title?: string;
  subtitle?: string;
  defaultThemeId?: string;
  texts?: string[];
};

const EMPTY_MARKED = Array.from({ length: 25 }, () => false);
const MARKED_CIRCLE_IMAGE = "/data/assets/red-circle.png";

export default function BingoGamePage() {
  const [portfolio, setPortfolio] = useState<{ bingo?: BingoData } | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [selectedThemeId, setSelectedThemeId] = useState(BINGO_THEMES[0].id);
  const [board, setBoard] = useState<string[]>([]);
  const [marked, setMarked] = useState<boolean[]>(EMPTY_MARKED);

  const bingoConfig = portfolio?.bingo;
  const activeTheme =
    BINGO_THEMES.find((theme) => theme.id === selectedThemeId) ??
    BINGO_THEMES[0];
  const markedCount = marked.filter(Boolean).length;
  const winningLine = getWinningLine(marked);
  const hasBingo = Boolean(winningLine);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      const data = await loadPortfolioData();
      if (!isMounted) return;

      setPortfolio(data);
      setBoard(buildBingoBoard(data?.bingo?.texts ?? []));
      setSelectedThemeId(data?.bingo?.defaultThemeId || BINGO_THEMES[0].id);
      setIsLoading(false);
    };

    void loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleTileClick = (index: number) => {
    if (hasBingo) return;
    setMarked((current) => {
      const next = [...current];
      next[index] = !next[index];
      return next;
    });
  };

  const handlePlayAgain = () => {
    const texts = bingoConfig?.texts || [];
    setBoard(buildBingoBoard(texts));
    setMarked(EMPTY_MARKED);
  };

  if (isLoading) {
    return (
      <div className="portfolio-page-shell min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <Spinner size="lg" label="Loading bingo board..." />
          <p className="text-sm text-[var(--dil-color-muted-text)]">
            Loading bingo board...
          </p>
        </div>
      </div>
    );
  }

  return (
    <PlaygroundShell
      title={bingoConfig?.title || "Playground Bingo"}
      retroTitle={`[${(bingoConfig?.title || "PLAYGROUND_BINGO")
        .toUpperCase()
        .replace(/\s+/g, "_")}]`}
      subtitle={
        bingoConfig?.subtitle ||
        "Click the matching tiles as you find them. Complete a row, column, or diagonal to win."
      }
      retroCommand="./bingo --grid=5x5 --random"
      icon={faBorderAll}
      maxWidth="6xl"
    >
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          {/* Left Column: Controls & Stats */}
          <div className="space-y-5">
            <Card padding="none" className="portfolio-card p-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-[var(--dil-color-primary-text)]"
                />
                <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)]">
                  How to Play
                </h2>
              </div>

              <p className="text-sm text-[var(--dil-color-muted-text)] leading-relaxed">
                Each tile pulls a phrase from your Admin-managed Bingo list.
                Click tiles as you spot them—complete any row, column, or
                diagonal to trigger Bingo.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-3.5">
                  <p className="text-xs uppercase tracking-wider text-[var(--dil-color-muted-text)] font-semibold">
                    Marked
                  </p>
                  <p className="portfolio-mono mt-1.5 text-2xl font-bold text-[var(--dil-color-primary-text)]">
                    {markedCount}/25
                  </p>
                </div>
                <div className="rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-3.5">
                  <p className="text-xs uppercase tracking-wider text-[var(--dil-color-muted-text)] font-semibold">
                    Status
                  </p>
                  <p className="mt-1.5 text-2xl font-bold text-[var(--dil-color-text)]">
                    {hasBingo ? "Bingo!" : "Playing"}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={handlePlayAgain}
                className="w-full font-bold"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-4 h-4" />
                <span>Play Again</span>
              </Button>
            </Card>

            <Card padding="none" className="portfolio-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faPalette}
                    className="text-[var(--dil-color-primary-text)]"
                  />
                  <h2 className="portfolio-heading text-sm font-bold text-[var(--dil-color-text)]">
                    Board Preset
                  </h2>
                </div>
                <Badge variant="outline" className="normal-case tracking-normal">
                  {activeTheme.name}
                </Badge>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bingo-board-theme" className="text-xs font-bold">
                  Available presets
                </Label>
                <Select
                  id="bingo-board-theme"
                  value={selectedThemeId}
                  onChange={(e) => setSelectedThemeId(e.target.value)}
                  className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
                >
                  {BINGO_THEMES.map((themeItem) => (
                    <option key={themeItem.id} value={themeItem.id}>
                      {themeItem.name}
                    </option>
                  ))}
                </Select>
              </div>

              <p className="text-xs text-[var(--dil-color-muted-text)]">
                {activeTheme.description}
              </p>
            </Card>
          </div>

          {/* Right Column: 5x5 Bingo Grid */}
          <Card padding="none" className="portfolio-card p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                  Board
                </p>
                <h2 className="portfolio-heading text-xl font-bold text-[var(--dil-color-text)]">
                  5 &times; 5 Bingo Grid
                </h2>
              </div>
              <Badge variant="secondary" className="normal-case tracking-normal">
                Randomized tiles
              </Badge>
            </div>

            <div className="relative">
              <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
                {board.map((cell, index) => {
                  const isMarked = marked[index];
                  const isWinning = winningLine?.includes(index) ?? false;

                  return (
                    <button
                      key={`${cell}-${index}`}
                      type="button"
                      aria-pressed={isMarked}
                      onClick={() => handleTileClick(index)}
                      className={`relative min-h-[68px] sm:min-h-[86px] overflow-hidden rounded-[var(--dil-radius-sm)] border-2 p-1.5 sm:p-2 text-center text-[11px] sm:text-xs font-bold leading-tight cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)] ${
                        isWinning
                          ? "border-[var(--dil-color-secondary)] bg-[var(--dil-color-secondary)] text-[var(--dil-color-secondary-foreground)] ring-2 ring-[var(--dil-color-primary)]"
                          : isMarked
                          ? "border-[var(--dil-color-primary)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-text)]"
                          : "border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] text-[var(--dil-color-text)] hover:border-[var(--dil-color-primary)]"
                      }`}
                    >
                      {isMarked ? (
                        <Image
                          src={MARKED_CIRCLE_IMAGE}
                          alt="Marked bingo circle"
                          fill
                          sizes="(max-width: 640px) 20vw, 110px"
                          className="absolute inset-0 h-full w-full object-contain opacity-90 pointer-events-none"
                        />
                      ) : null}
                      <span className="relative z-10 block break-words">
                        {cell}
                      </span>
                    </button>
                  );
                })}
              </div>

              {hasBingo ? (
                <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[var(--dil-radius-md)] bg-black/75 backdrop-blur-sm p-4">
                  <Card
                    padding="none"
                    className="portfolio-card w-full max-w-sm p-6 text-center space-y-4"
                  >
                    <FontAwesomeIcon
                      icon={faTrophy}
                      className="text-4xl text-[var(--dil-color-primary-text)]"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-secondary-text)]">
                        Bingo!
                      </p>
                      <h3 className="portfolio-heading text-3xl font-bold text-[var(--dil-color-text)]">
                        You got it
                      </h3>
                    </div>
                    <p className="text-sm text-[var(--dil-color-muted-text)]">
                      A complete winning line is marked. Press Play Again to
                      shuffle a fresh board.
                    </p>
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={handlePlayAgain}
                      className="font-bold"
                    >
                      <FontAwesomeIcon
                        icon={faRotateRight}
                        className="w-4 h-4"
                      />
                      <span>Play Again</span>
                    </Button>
                  </Card>
                </div>
              ) : null}
            </div>
          </Card>
        </div>

        <Alert variant="info" title="Admin-Managed Content" className="text-xs">
          Bingo words, title, and subtitle are loaded dynamically from your
          portfolio store, so updates in Admin &rarr; Bingo appear here
          immediately.
        </Alert>
      </div>
    </PlaygroundShell>
  );
}
