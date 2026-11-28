"use client";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearchPlus, faSearchMinus } from "@fortawesome/free-solid-svg-icons";
import SimpleBar from "simplebar-react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from "pdfjs-dist";

type FitMode = "page-width" | "page-fit" | "custom";

const PREVIEW_TIMEOUT_MS = 20_000;

interface PDFViewerProps {
  url: string;
  fileName?: string;
  className?: string;
}

export default function PDFViewer({
  url,
  fileName = "Document",
  className = "",
}: PDFViewerProps) {
  const [result, setResult] = useState<{
    url: string;
    document?: PDFDocumentProxy;
    error?: string;
  }>();
  const pdfDoc = result?.url === url ? result.document : undefined;
  const error = result?.url === url ? result.error : undefined;
  const totalPages = pdfDoc?.numPages ?? 0;
  const loading = !pdfDoc && !error;
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [fitMode, setFitMode] = useState<FitMode>("page-width");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<Map<number, HTMLCanvasElement>>(new Map());

  useEffect(() => {
    let active = true;
    let task: PDFDocumentLoadingTask | undefined;

    function stop() {
      active = false;
      void task?.destroy().catch(() => {});
      task = undefined;
    }

    const timeout = window.setTimeout(() => {
      stop();
      setResult({ url, error: "PDF preview took too long. Use Open PDF to view it directly." });
    }, PREVIEW_TIMEOUT_MS);

    async function load() {
      try {
        const pdfjs = await import("pdfjs-dist");
        if (!active) return;

        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        task = pdfjs.getDocument({ url });
        const document = await task.promise;
        if (!active) return;
        setCurrentPage(1);
        setResult({ url, document });
      } catch (error) {
        if (!active) return;
        console.error("PDF load error:", error);
        setResult({ url, error: "Failed to load PDF. Use Open PDF to view it directly." });
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void load();
    return () => {
      window.clearTimeout(timeout);
      stop();
    };
  }, [url]);

  useEffect(() => {
    const container = containerRef.current;
    if (!pdfDoc || !container) return;

    let active = true;
    let task: RenderTask | undefined;

    async function renderPages(document: PDFDocumentProxy, container: HTMLDivElement) {
      for (let number = 1; number <= document.numPages && active; number++) {
        try {
          const page = await document.getPage(number);
          const canvas = canvasRefs.current.get(number);
          if (!active || !canvas) continue;

          let zoom = scale;
          if (fitMode !== "custom") {
            const pageSize = page.getViewport({ scale: 1 });
            zoom = Math.max(1, container.clientWidth - 40) / pageSize.width;
            if (fitMode === "page-fit") {
              zoom = Math.min(zoom, Math.max(1, container.clientHeight - 40) / pageSize.height);
            }
          }

          const viewport = page.getViewport({ scale: zoom });
          const dpr = window.devicePixelRatio || 1;
          canvas.width = Math.ceil(viewport.width * dpr);
          canvas.height = Math.ceil(viewport.height * dpr);
          canvas.style.width = viewport.width + "px";
          canvas.style.height = viewport.height + "px";

          task = page.render({ canvas, viewport, transform: [dpr, 0, 0, dpr, 0, 0] });
          await task.promise;
        } catch (error) {
          if (active) console.error("PDF page render error:", error);
        }
      }
    }

    void renderPages(pdfDoc, container);
    return () => {
      active = false;
      task?.cancel();
    };
  }, [pdfDoc, scale, fitMode]);

  // Track scroll to update current page
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onScroll = () => {
      const scrollTop = container.scrollTop;
      let pageInView = 1;
      const pages = container.querySelectorAll("[data-page-number]");
      pages.forEach((pageEl) => {
        const el = pageEl as HTMLElement;
        const top = el.offsetTop - container.offsetTop;
        const height = el.offsetHeight;
        if (scrollTop >= top - 100 && scrollTop < top + height - 100) {
          pageInView = parseInt(el.dataset.pageNumber || "1", 10);
        }
      });
      setCurrentPage(pageInView);
    };
    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, [pdfDoc]);

  const handleZoomIn = () => {
    setFitMode("custom");
    setScale((s) => Math.min(s + 0.25, 5));
  };
  const handleZoomOut = () => {
    setFitMode("custom");
    setScale((s) => Math.max(s - 0.25, 0.5));
  };
  const handleFitWidth = () => setFitMode("page-width");
  const handleFitPage = () => setFitMode("page-fit");

  if (error) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center ${className}`}
      >
        <div role="alert" className="text-sm text-gray-300">{error}</div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full flex flex-col bg-[#525252] ${className}`}>
      {loading ? (
        <div className="flex items-center justify-center h-full bg-[#525252]">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-600 border-t-gray-300" />
            <span role="status" className="text-gray-300 text-sm">Loading PDF...</span>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between px-4 py-2 bg-[#323639] text-white shrink-0 border-b border-gray-700 shadow-md">
            <div className="text-sm text-gray-300">
              Page {currentPage} / {totalPages}
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={handleZoomOut}
                disabled={scale <= 0.5}
                className="p-2 rounded hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Zoom out"
              >
                <FontAwesomeIcon icon={faSearchMinus} className="w-4 h-4" />
              </button>
              <button
                onClick={handleZoomIn}
                disabled={scale >= 5}
                className="p-2 rounded hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Zoom in"
              >
                <FontAwesomeIcon icon={faSearchPlus} className="w-4 h-4" />
              </button>
              <span className="text-sm min-w-[50px] text-center text-gray-300 mx-1">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={handleFitWidth}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  fitMode === "page-width"
                    ? "bg-gray-600 text-white"
                    : "bg-transparent text-gray-300 hover:bg-gray-600"
                }`}
                title="Fit to width"
              >
                Fit Width
              </button>
              <button
                onClick={handleFitPage}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  fitMode === "page-fit"
                    ? "bg-gray-600 text-white"
                    : "bg-transparent text-gray-300 hover:bg-gray-600"
                }`}
                title="Fit to page"
              >
                Fit Page
              </button>
            </div>
            <div className="text-sm text-gray-300 truncate max-w-[200px]">
              {fileName}
            </div>
          </div>

          <SimpleBar
            scrollableNodeProps={{ ref: containerRef }}
            className="flex-1 min-h-0"
            autoHide={false}
          >
            <div className="flex flex-col items-center p-5 gap-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <div
                    key={pageNum}
                    data-page-number={pageNum}
                    className="bg-white shadow-2xl"
                  >
                    <canvas
                      ref={(el) => {
                        if (el) canvasRefs.current.set(pageNum, el);
                        else canvasRefs.current.delete(pageNum);
                      }}
                      className="select-none block"
                      style={{ userSelect: "none" }}
                    />
                  </div>
                )
              )}
            </div>
          </SimpleBar>
        </>
      )}
    </div>
  );
}
