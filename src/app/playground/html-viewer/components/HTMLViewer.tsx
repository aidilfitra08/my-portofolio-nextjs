"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import TwoPanelResizable from "@/components/shared/TwoPanelResizable";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCode,
  faDisplay,
  faFileCode,
} from "@fortawesome/free-solid-svg-icons";
import { Button, Card, TextArea } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

export default function HTMLViewer() {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  const [htmlContent, setHtmlContent] = useState<string>("");
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!iframeRef.current) return;
    const iframe = iframeRef.current;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (iframeDoc) {
      iframeDoc.open();
      iframeDoc.write(htmlContent);
      iframeDoc.close();
    }
  }, [htmlContent]);

  const editorPanel = (
    <Card
      padding="none"
      className="portfolio-card flex flex-col overflow-hidden w-full h-full"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)]">
        <FontAwesomeIcon
          icon={faCode}
          className="text-[var(--dil-color-primary-text)]"
        />
        <h2 className="portfolio-heading text-sm font-bold text-[var(--dil-color-text)]">
          {isRetro ? "[HTML_CODE]" : "HTML Source"}
        </h2>
      </div>
      <TextArea
        aria-label="HTML code input"
        value={htmlContent}
        onChange={(e) => setHtmlContent(e.target.value)}
        placeholder="Type or paste your HTML here..."
        spellCheck={false}
        className="flex-1 w-full h-full border-0 rounded-none bg-[var(--dil-color-surface)] portfolio-mono text-sm resize-none"
      />
    </Card>
  );

  const previewPanel = (
    <Card
      padding="none"
      className="portfolio-card flex flex-col overflow-hidden w-full h-full"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)]">
        <FontAwesomeIcon
          icon={faDisplay}
          className="text-[var(--dil-color-primary-text)]"
        />
        <h2 className="portfolio-heading text-sm font-bold text-[var(--dil-color-text)]">
          {isRetro ? "[PREVIEW]" : "Live Preview"}
        </h2>
      </div>
      <div className="flex-1 bg-white overflow-auto">
        <iframe
          ref={iframeRef}
          title="HTML Preview"
          className="w-full h-full bg-white border-0"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </Card>
  );

  return (
    <div className="portfolio-page-shell min-h-screen flex flex-col relative">
      <header className="relative z-10 bg-[var(--dil-color-surface)] border-b-2 border-[var(--dil-color-border)]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4 flex-wrap">
          <Button as={Link} href="/playground" variant="outline" size="sm">
            <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
            <span>Back to Playground</span>
          </Button>

          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faFileCode}
              className="text-xl text-[var(--dil-color-primary-text)]"
            />
            <div>
              <h1 className="portfolio-heading text-xl md:text-2xl font-bold text-[var(--dil-color-text)]">
                {isRetro ? "[HTML_VIEWER]" : "HTML Viewer"}
              </h1>
              <p className="text-xs text-[var(--dil-color-muted-text)]">
                {isRetro
                  ? "$ ./preview --live"
                  : "Split-pane HTML sandbox with instant preview"}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto w-full flex-1 px-4 py-4">
        <div className="flex lg:hidden flex-col gap-4 h-[calc(100vh-140px)]">
          <div className="flex-1 min-h-0">{editorPanel}</div>
          <div className="flex-1 min-h-0">{previewPanel}</div>
        </div>

        <div className="hidden lg:flex h-[calc(100vh-140px)]">
          <TwoPanelResizable
            className="h-full w-full"
            handleClassName="w-4 items-center justify-center cursor-col-resize select-none touch-none flex"
            defaultLeftSize="50%"
            minLeftSize="20%"
            minRightSize="20%"
            left={editorPanel}
            right={previewPanel}
          />
        </div>
      </main>
    </div>
  );
}
