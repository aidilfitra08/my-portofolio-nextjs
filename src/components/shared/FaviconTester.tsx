"use client";

import { useState } from "react";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Button, Card } from "dil-ui";

export default function FaviconTester() {
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("light");

  const forceFaviconUpdate = (theme: "light" | "dark") => {
    const existingIcons = document.querySelectorAll(
      'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]'
    );
    existingIcons.forEach((icon) => icon.remove());

    const timestamp = new Date().getTime();
    const faviconPath =
      theme === "dark" ? "/favicon-dark.ico" : "/favicon-light.ico";
    const faviconUrl = `${faviconPath}?v=${timestamp}`;

    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/x-icon";
    link.href = faviconUrl;
    link.setAttribute("sizes", "any");
    document.head.appendChild(link);

    setCurrentTheme(theme);
  };

  return (
    <Card padding="none" className="portfolio-card p-6 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)]">
          Force Favicon Mode
        </h2>
        <Badge variant="secondary" className="normal-case tracking-normal">
          {`Active: ${currentTheme}`}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          variant={currentTheme === "light" ? "primary" : "outline"}
          size="md"
          onClick={() => forceFaviconUpdate("light")}
          className="flex-1 font-semibold"
        >
          <FontAwesomeIcon icon={faSun} className="w-4 h-4" />
          <span>Force Light</span>
        </Button>

        <Button
          type="button"
          variant={currentTheme === "dark" ? "primary" : "outline"}
          size="md"
          onClick={() => forceFaviconUpdate("dark")}
          className="flex-1 font-semibold"
        >
          <FontAwesomeIcon icon={faMoon} className="w-4 h-4" />
          <span>Force Dark</span>
        </Button>
      </div>
    </Card>
  );
}
