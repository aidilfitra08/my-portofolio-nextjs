"use client";

import { faImage } from "@fortawesome/free-solid-svg-icons";
import { Alert, Card } from "dil-ui";

import FaviconTester from "@/components/shared/FaviconTester";
import PlaygroundShell from "../components/PlaygroundShell";

export default function FaviconTestPage() {
  return (
    <PlaygroundShell
      title="Favicon Theme Tester"
      retroTitle="[FAVICON_TESTER]"
      subtitle="Verify light and dark browser tab favicon switching with cache-busted icon injection."
      retroCommand="./favicon --verify-theme"
      icon={faImage}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        <FaviconTester />

        <Card padding="none" className="portfolio-card p-6 space-y-4">
          <h2 className="portfolio-heading text-lg font-bold text-[var(--dil-color-text)]">
            Browser Testing Instructions
          </h2>

          <ol className="list-decimal pl-5 space-y-2 text-sm text-[var(--dil-color-text)] leading-relaxed">
            <li>Use the buttons above to force a light or dark favicon update.</li>
            <li>Inspect your browser tab icon for the updated favicon asset.</li>
            <li>
              Toggle your OS light/dark theme to confirm automatic media-query
              icon switching.
            </li>
            <li>
              If Chromium or Edge caches the previous icon, try a hard refresh
              (<code className="portfolio-mono text-xs">Ctrl + Shift + R</code>)
              or open a fresh tab.
            </li>
          </ol>

          <Alert variant="info" className="text-xs">
            Cache-busting query parameters are appended automatically on each
            forced switch to bypass aggressive browser icon caches.
          </Alert>
        </Card>
      </div>
    </PlaygroundShell>
  );
}
