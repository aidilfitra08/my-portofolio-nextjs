"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faClock,
  faCompress,
  faExpand,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Button, Card, Spinner } from "dil-ui";
import Link from "next/link";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

export default function ClockPage() {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  const [time, setTime] = useState<Date | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);

  const formattedTime = useMemo(() => {
    if (!time) return "00:00:00";
    return time.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }, [time]);

  const formattedDate = useMemo(() => {
    if (!time) return "";
    return time.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }, [time]);

  const milliseconds = useMemo(() => {
    if (!time) return "000";
    return String(time.getMilliseconds()).padStart(3, "0");
  }, [time]);

  useEffect(() => {
    let animationFrameId: number;
    let lastUpdate = 0;

    const updateTime = () => {
      const now = Date.now();
      if (now - lastUpdate >= 10) {
        setTime(new Date());
        lastUpdate = now;
      }
      animationFrameId = requestAnimationFrame(updateTime);
    };

    animationFrameId = requestAnimationFrame(updateTime);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    let controlsTimeout: ReturnType<typeof setTimeout>;
    const handleUserActivity = () => {
      setShowControls(true);
      clearTimeout(controlsTimeout);
      controlsTimeout = setTimeout(() => {
        if (isFullscreen) {
          setShowControls(false);
        }
      }, 3000);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("mousemove", handleUserActivity);
    document.addEventListener("touchstart", handleUserActivity);

    return () => {
      clearTimeout(controlsTimeout);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("mousemove", handleUserActivity);
      document.removeEventListener("touchstart", handleUserActivity);
    };
  }, [isFullscreen]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!isFullscreen) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.log("Fullscreen not supported:", error);
    }
  }, [isFullscreen]);

  if (!time) {
    return (
      <div className="portfolio-page-shell h-dvh w-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Spinner size="lg" label="Loading clock..." />
          <p className="text-sm text-[var(--dil-color-muted-text)]">
            Syncing clock...
          </p>
        </div>
      </div>
    );
  }

  const utcOffsetHours = time.getTimezoneOffset() / -60;
  const utcLabel = `UTC${utcOffsetHours >= 0 ? "+" : ""}${utcOffsetHours}`;

  return (
    <main
      className="portfolio-page-shell h-dvh w-screen flex flex-col items-center justify-center overflow-hidden relative select-none"
      style={{ touchAction: "manipulation" }}
    >
      {/* Top Controls */}
      <div
        className={`absolute top-0 left-0 right-0 z-10 transition-opacity duration-500 ${
          showControls ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between p-4 md:p-6">
          <Button as={Link} href="/playground" variant="outline" size="sm">
            <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Playground</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            <FontAwesomeIcon
              icon={isFullscreen ? faCompress : faExpand}
              className="w-3.5 h-3.5"
            />
            <span className="hidden sm:inline">
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </span>
          </Button>
        </div>
      </div>

      {/* Main Clock Display */}
      <div className="text-center relative z-0 px-4 max-w-full">
        <div className="flex items-center justify-center gap-2.5 mb-5 md:mb-7">
          <FontAwesomeIcon
            icon={faClock}
            className="text-xl md:text-2xl text-[var(--dil-color-primary-text)]"
          />
          {isRetro ? (
            <span className="portfolio-mono text-sm md:text-base text-[var(--dil-color-muted-text)]">
              <span className="text-[var(--dil-color-secondary-text)]">$</span>{" "}
              ./clock --realtime
            </span>
          ) : (
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
              Realtime System Clock
            </span>
          )}
        </div>

        <h1 className="portfolio-mono text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-wider text-[var(--dil-color-primary-text)] terminal-glow leading-none tabular-nums">
          {formattedTime}
        </h1>

        <div className="portfolio-mono text-2xl md:text-4xl font-semibold text-[var(--dil-color-secondary-text)] mt-3 mb-6 md:mb-8 tabular-nums">
          .{milliseconds}
        </div>

        <Card padding="none" className="portfolio-card inline-block px-6 py-3 md:px-8 md:py-4">
          <p className="portfolio-heading text-sm md:text-lg font-semibold text-[var(--dil-color-text)] tracking-wide">
            {isRetro ? `[ ${formattedDate} ]` : formattedDate}
          </p>
        </Card>

        <div className="mt-6 md:mt-8 flex flex-wrap items-center justify-center gap-2">
          <Badge variant="outline" className="normal-case tracking-normal">
            {`System Time: ${utcLabel}`}
          </Badge>
          <Badge variant="outline" className="normal-case tracking-normal">
            Precision: 10ms
          </Badge>
        </div>
      </div>

      {/* Retro-only corner decorations */}
      <div
        className="portfolio-retro-only absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[var(--dil-color-primary)] opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="portfolio-retro-only absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[var(--dil-color-primary)] opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="portfolio-retro-only absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[var(--dil-color-primary)] opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="portfolio-retro-only absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[var(--dil-color-primary)] opacity-50 pointer-events-none"
        aria-hidden="true"
      />
    </main>
  );
}
