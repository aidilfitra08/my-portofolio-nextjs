"use client";

import React, { useCallback, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBolt,
  faCrown,
  faGift,
  faHeart,
  faRocket,
  faStar,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Badge, Button, Card, Progress } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import { useHydrated } from "@/hooks/useHydrated";

const MILESTONE_MESSAGES: Readonly<Partial<Record<number, string>>> = {
  3: "Nice! You found 3 Easter eggs — keep exploring!",
  5: "Awesome! 5 eggs found — you're getting close!",
  8: "Master Egg Hunter! You found all 8 Easter eggs!",
};

export default function EasterEggPlayground() {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  const [{ points, foundEggs, congratsMessage }, setProgress] = useState(
    () => ({
      points: 0,
      foundEggs: new Set<string>(),
      congratsMessage: "",
    })
  );
  const [showHiddenButton, setShowHiddenButton] = useState(false);
  const [clicks, setClicks] = useState(0);
  const hydrated = useHydrated();
  const isMobile =
    hydrated && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lastClickTime = useRef(0);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addEgg = useCallback((eggId: string, eggPoints = 1) => {
    setProgress((current) => {
      if (current.foundEggs.has(eggId)) return current;

      const nextPoints = current.points + eggPoints;
      return {
        points: nextPoints,
        foundEggs: new Set([...current.foundEggs, eggId]),
        congratsMessage:
          MILESTONE_MESSAGES[nextPoints] ?? current.congratsMessage,
      };
    });
  }, []);

  useEffect(() => {
    if (!congratsMessage) return;
    const timer = setTimeout(() => {
      setProgress((current) =>
        current.congratsMessage === congratsMessage
          ? { ...current, congratsMessage: "" }
          : current
      );
    }, 4000);

    return () => clearTimeout(timer);
  }, [congratsMessage]);

  useEffect(() => {
    if (!hydrated || isMobile) return;

    let secretSequence = "";
    let konamiSequence = "";
    const konamiCode =
      "ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRight";

    const handleKeyPress = (event: KeyboardEvent) => {
      secretSequence = (secretSequence + event.key.toUpperCase()).slice(-6);
      if (secretSequence === "EASTER") {
        addEgg("keystroke");
        secretSequence = "";
      }
    };

    const handleKonami = (event: KeyboardEvent) => {
      konamiSequence = (konamiSequence + event.key).slice(-konamiCode.length);
      if (konamiSequence === konamiCode) {
        addEgg("konami", 2);
        konamiSequence = "";
      }
    };

    window.addEventListener("keypress", handleKeyPress);
    window.addEventListener("keydown", handleKonami);
    return () => {
      window.removeEventListener("keypress", handleKeyPress);
      window.removeEventListener("keydown", handleKonami);
    };
  }, [addEgg, hydrated, isMobile]);

  const handleTitleClick = () => {
    const now = Date.now();
    if (now - lastClickTime.current < 500) {
      setClicks((prev) => prev + 1);
      if (clicks + 1 === 3) {
        addEgg("triple-click");
        setClicks(0);
      }
    } else {
      setClicks(1);
    }
    lastClickTime.current = now;
  };

  const handleHoverZone = () => {
    if (!showHiddenButton) {
      setShowHiddenButton(true);
    }
  };

  const handleHiddenButton = () => {
    addEgg("hidden-button");
  };

  const handleEmojiPressEnd = useCallback(() => {
    if (pressTimer.current !== null) clearTimeout(pressTimer.current);
    pressTimer.current = null;
  }, []);

  useEffect(() => handleEmojiPressEnd, [handleEmojiPressEnd]);

  const handleEmojiPressStart = () => {
    handleEmojiPressEnd();
    pressTimer.current = setTimeout(() => {
      pressTimer.current = null;
      addEgg("long-press");
    }, 2000);
  };

  const handleSparkleClick = () => {
    addEgg("corner-sparkle");
  };

  const handleInvisibleClick = () => {
    addEgg("invisible");
  };

  const progressPercent = Math.min(100, Math.round((foundEggs.size / 8) * 100));

  return (
    <main className="portfolio-page-shell min-h-screen py-10 md:py-14 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        {/* Top bar + Corner Sparkle Easter Egg #7 */}
        <div className="flex items-center justify-between gap-4">
          <Button as={Link} href="/playground" variant="outline" size="sm">
            <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
            <span>
              {isRetro ? "[PLAYGROUND_MENU]" : "Back to Playground"}
            </span>
          </Button>

          <button
            type="button"
            onClick={handleSparkleClick}
            className="p-2 rounded-[var(--dil-radius-sm)] text-[var(--dil-color-secondary-text)] hover:text-[var(--dil-color-primary-text)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            aria-label="Sparkle"
            title="Sparkle"
          >
            <FontAwesomeIcon icon={faStar} className="text-xl" />
          </button>
        </div>

        {/* Header (Triple-click title Easter Egg #3) */}
        <header className="pb-5 border-b-2 border-[var(--dil-color-border)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faGift}
                className="text-2xl text-[var(--dil-color-primary-text)]"
              />
              <h1
                ref={titleRef}
                onClick={handleTitleClick}
                className="portfolio-heading text-3xl sm:text-4xl font-bold text-[var(--dil-color-text)] tracking-tight cursor-pointer select-none"
              >
                {isRetro ? "[EASTER_EGG_HUNT]" : "Easter Egg Hunt"}
              </h1>
            </div>

            <Badge
              variant="secondary"
              className="inline-flex items-center gap-2 px-3 py-1 text-sm normal-case tracking-normal"
            >
              <FontAwesomeIcon icon={faTrophy} className="w-3.5 h-3.5" />
              <span>{`Score: ${points} / 8`}</span>
            </Badge>
          </div>

          <p className="text-sm text-[var(--dil-color-muted-text)]">
            {isMobile
              ? "Mobile Mode: Keyboard sequences are disabled, but interactive eggs are still hidden around this page."
              : 'Hint: Try typing "EASTER", experimenting with arrow sequences, or clicking around...'}
          </p>
        </header>

        {/* Interactive Playground Card */}
        <Card padding="none" className="portfolio-card p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-5 text-center space-y-2">
              <FontAwesomeIcon
                icon={faRocket}
                className="text-3xl text-[var(--dil-color-info-text)]"
              />
              <p className="font-semibold text-xs sm:text-sm text-[var(--dil-color-text)]">
                Triple click the title!
              </p>
            </div>

            <button
              type="button"
              onMouseDown={handleEmojiPressStart}
              onMouseUp={handleEmojiPressEnd}
              onMouseLeave={handleEmojiPressEnd}
              onTouchStart={handleEmojiPressStart}
              onTouchEnd={handleEmojiPressEnd}
              onTouchCancel={handleEmojiPressEnd}
              className="rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-5 text-center space-y-2 cursor-pointer active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
            >
              <FontAwesomeIcon
                icon={faGift}
                className="text-3xl text-[var(--dil-color-success-text)]"
              />
              <p className="font-semibold text-xs sm:text-sm text-[var(--dil-color-text)]">
                Hold me for 2s!
              </p>
            </button>

            <div className="rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-5 text-center space-y-2">
              <FontAwesomeIcon
                icon={faBolt}
                className="text-3xl text-[var(--dil-color-secondary-text)]"
              />
              <p className="font-semibold text-xs sm:text-sm text-[var(--dil-color-text)]">
                Keep exploring!
              </p>
            </div>

            <div className="rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-5 text-center space-y-2">
              <FontAwesomeIcon
                icon={faHeart}
                className="text-3xl text-[var(--dil-color-danger-text)]"
              />
              <p className="font-semibold text-xs sm:text-sm text-[var(--dil-color-text)]">
                8 eggs hidden!
              </p>
            </div>
          </div>

          {/* Hover zone & hidden button (Easter Eggs #4 & #5) */}
          <div className="relative h-32 rounded-[var(--dil-radius-md)] border-2 border-dashed border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] overflow-hidden">
            <div
              onMouseEnter={handleHoverZone}
              className="absolute left-1/4 top-0 w-1/4 h-full cursor-help"
              title="Hover here..."
            />
            {showHiddenButton ? (
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleHiddenButton}
                  className="font-bold shadow-lg"
                >
                  You found me!
                </Button>
              </div>
            ) : null}
            <div className="flex items-center justify-center h-full text-center p-4">
              <p className="text-sm sm:text-base text-[var(--dil-color-text)]">
                There&apos;s something hidden in this box... try hovering around
                the left side.
              </p>
            </div>
          </div>

          {/* Invisible button zone (Easter Egg #8) */}
          <div className="relative h-24 rounded-[var(--dil-radius-md)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] flex items-center justify-center px-4">
            <p className="text-sm sm:text-base text-[var(--dil-color-text)] text-center">
              One more egg is hiding somewhere on this page...
            </p>
            <button
              type="button"
              onClick={handleInvisibleClick}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 opacity-0 hover:opacity-100 focus-visible:opacity-100 rounded-full border-2 border-[var(--dil-color-primary)] bg-[var(--dil-color-primary)]/20 transition-opacity cursor-pointer"
              aria-label="Hidden button"
            />
          </div>

          {/* Egg collection progress */}
          <div className="pt-5 border-t border-[var(--dil-color-border)] space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)] flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCrown}
                  className="text-[var(--dil-color-secondary-text)]"
                />
                <span>Eggs Found: {foundEggs.size} / 8</span>
              </h2>
              <Badge variant="outline" className="normal-case tracking-normal">
                {`${progressPercent}%`}
              </Badge>
            </div>

            <Progress value={progressPercent} aria-label="Easter egg progress" />

            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {Array.from({ length: 8 }, (_, i) => {
                const unlocked = i < foundEggs.size;
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-[var(--dil-radius-sm)] border-2 flex items-center justify-center text-lg font-bold ${
                      unlocked
                        ? "border-[var(--dil-color-primary)] bg-[var(--dil-color-primary)] text-[var(--dil-color-primary-foreground)]"
                        : "border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-muted-text)]"
                    }`}
                  >
                    {unlocked ? (
                      <FontAwesomeIcon icon={faStar} aria-label="Found egg" />
                    ) : (
                      "?"
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        <Alert variant="info" title="Easter Egg Hints" className="text-xs">
          <ul className="list-disc pl-4 space-y-1">
            <li>Try typing secret words on your keyboard...</li>
            <li>Click prominent headings multiple times.</li>
            <li>Press and hold interactive tiles.</li>
            <li>Hover carefully across suspicious boxes and corners.</li>
            {!isMobile ? (
              <li>Try classic arrow key sequences (Up Up Down Down Left Right Left Right).</li>
            ) : null}
          </ul>
        </Alert>
      </div>

      {/* Milestone congrats toast */}
      {congratsMessage ? (
        <div className="fixed inset-x-0 bottom-6 flex justify-center px-4 z-50 pointer-events-none">
          <div className="pointer-events-auto max-w-md w-full">
            <Alert
              variant="success"
              title="Milestone Unlocked!"
              icon={<FontAwesomeIcon icon={faTrophy} className="w-4 h-4" />}
              className="shadow-2xl"
            >
              {congratsMessage}
            </Alert>
          </div>
        </div>
      ) : null}
    </main>
  );
}
