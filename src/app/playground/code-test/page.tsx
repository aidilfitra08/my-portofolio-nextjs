"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faLaptopCode,
  faPlay,
  faUpload,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Button, Card, IconButton, Select, Spinner } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const SAMPLE_QUESTION = {
  id: 1,
  title: "Two Sum",
  difficulty: "Easy",
  description:
    "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
  examples: [
    {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
      explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
    },
    {
      input: "nums = [3,2,4], target = 6",
      output: "[1,2]",
    },
  ],
  constraints: [
    "2 <= nums.length <= 10⁴",
    "-10⁹ <= nums[i] <= 10⁹",
    "-10⁹ <= target <= 10⁹",
    "Only one valid answer exists.",
  ],
};

const LANGUAGE_CONFIG = {
  javascript: {
    name: "JavaScript",
    ext: "js",
    monaco: "javascript",
    template: "// Write your code here\nfunction solution() {\n    \n}",
  },
  typescript: {
    name: "TypeScript",
    ext: "ts",
    monaco: "typescript",
    template: "// Write your code here\nfunction solution(): void {\n    \n}",
  },
  go: {
    name: "Go",
    ext: "go",
    monaco: "go",
    template:
      'package main\n\nimport "fmt"\n\nfunc main() {\n    // Write your code here\n}',
  },
  php: {
    name: "PHP",
    ext: "php",
    monaco: "php",
    template: "<?php\n// Write your code here\n?>",
  },
  cpp: {
    name: "C++",
    ext: "cpp",
    monaco: "cpp",
    template:
      "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}",
  },
  java: {
    name: "Java",
    ext: "java",
    monaco: "java",
    template:
      "public class Main {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}",
  },
  python: {
    name: "Python",
    ext: "py",
    monaco: "python",
    template: "# Write your code here\ndef solution():\n    pass",
  },
  c: {
    name: "C",
    ext: "c",
    monaco: "c",
    template:
      "#include <stdio.h>\n\nint main() {\n    // Write your code here\n    return 0;\n}",
  },
};

export default function CodeTestPage() {
  const { appearance, resolvedMode } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  const [language, setLanguage] =
    useState<keyof typeof LANGUAGE_CONFIG>("javascript");
  const [code, setCode] = useState(LANGUAGE_CONFIG.javascript.template);
  const [codeStorage, setCodeStorage] = useState<
    Record<keyof typeof LANGUAGE_CONFIG, string>
  >({
    javascript: LANGUAGE_CONFIG.javascript.template,
    typescript: LANGUAGE_CONFIG.typescript.template,
    go: LANGUAGE_CONFIG.go.template,
    php: LANGUAGE_CONFIG.php.template,
    cpp: LANGUAGE_CONFIG.cpp.template,
    java: LANGUAGE_CONFIG.java.template,
    python: LANGUAGE_CONFIG.python.template,
    c: LANGUAGE_CONFIG.c.template,
  });
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"problem" | "submissions">(
    "problem"
  );
  const [outputHeight, setOutputHeight] = useState(200);
  const [isResizing, setIsResizing] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const editorContainer = document.getElementById("editor-container");
      if (!editorContainer) return;

      const containerRect = editorContainer.getBoundingClientRect();
      const newHeight = containerRect.bottom - e.clientY;
      const minHeight = 100;
      const maxHeight = containerRect.height - 200;

      if (newHeight >= minHeight && newHeight <= maxHeight) {
        setOutputHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "ns-resize";
      document.body.style.userSelect = "none";
    } else {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing]);

  const handleLanguageChange = (newLang: keyof typeof LANGUAGE_CONFIG) => {
    setCodeStorage((prev) => ({
      ...prev,
      [language]: code,
    }));

    setLanguage(newLang);
    setCode(codeStorage[newLang]);
    setOutput("");
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Running...");

    try {
      const response = await fetch("YOUR_BACKEND_URL/compile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language,
          code,
          questionId: SAMPLE_QUESTION.id,
        }),
      });

      const data = await response.json();
      setOutput(data.output || data.error || "No output");
    } catch (error) {
      setOutput(
        `Error: ${
          error instanceof Error ? error.message : "Failed to connect to server"
        }`
      );
    } finally {
      setIsRunning(false);
    }
  };

  const difficultyVariant =
    SAMPLE_QUESTION.difficulty.toLowerCase() === "easy"
      ? "primary"
      : SAMPLE_QUESTION.difficulty.toLowerCase() === "medium"
      ? "secondary"
      : "outline";

  return (
    <div className="portfolio-page-shell min-h-screen lg:h-screen flex flex-col overflow-x-hidden">
      {/* Header */}
      <header className="relative z-10 bg-[var(--dil-color-surface)] border-b-2 border-[var(--dil-color-border)] px-4 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <FontAwesomeIcon
            icon={faLaptopCode}
            className="text-xl text-[var(--dil-color-primary-text)]"
          />
          <h1 className="portfolio-heading text-lg sm:text-xl font-bold text-[var(--dil-color-text)]">
            {isRetro ? "> CodeTest Terminal" : "Code Test Sandbox"}
          </h1>
        </div>
        <Button as={Link} href="/playground" variant="outline" size="sm">
          <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
          <span>Exit</span>
        </Button>
      </header>

      {/* Main Split Workspace */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row lg:min-h-0 lg:overflow-hidden">
        {/* Left Panel - Problem Description */}
        <div className="w-full lg:w-1/2 bg-[var(--dil-color-surface)] lg:border-r-2 border-[var(--dil-color-border)] flex flex-col lg:overflow-hidden">
          <div className="lg:flex-1 lg:overflow-y-auto p-6 space-y-6">
            {/* Tabs */}
            <div className="flex gap-2 pb-4 border-b border-[var(--dil-color-border)]">
              <Button
                type="button"
                variant={activeTab === "problem" ? "primary" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("problem")}
                aria-pressed={activeTab === "problem"}
              >
                Problem
              </Button>
              <Button
                type="button"
                variant={activeTab === "submissions" ? "primary" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("submissions")}
                aria-pressed={activeTab === "submissions"}
              >
                Submissions
              </Button>
            </div>

            {activeTab === "problem" ? (
              <div className="space-y-6">
                <Card
                  padding="none"
                  className="portfolio-card p-4 bg-[var(--dil-color-surface-subtle)]"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-text)]">
                      {SAMPLE_QUESTION.title}
                    </h2>
                    <Badge
                      variant={difficultyVariant}
                      className="normal-case tracking-normal"
                    >
                      {SAMPLE_QUESTION.difficulty}
                    </Badge>
                  </div>
                </Card>

                <div className="space-y-2">
                  <h3 className="portfolio-heading text-base font-bold text-[var(--dil-color-primary-text)]">
                    Description
                  </h3>
                  <p className="text-sm md:text-base text-[var(--dil-color-text)] whitespace-pre-line leading-relaxed">
                    {SAMPLE_QUESTION.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="portfolio-heading text-base font-bold text-[var(--dil-color-primary-text)]">
                    Examples
                  </h3>
                  {SAMPLE_QUESTION.examples.map((example, idx) => (
                    <Card
                      key={idx}
                      padding="none"
                      className="portfolio-card p-4 bg-[var(--dil-color-surface-subtle)] space-y-2 text-sm"
                    >
                      <p className="font-bold text-[var(--dil-color-text)]">
                        Example {idx + 1}
                      </p>
                      <div>
                        <span className="font-semibold text-[var(--dil-color-muted-text)]">
                          Input:
                        </span>{" "}
                        <code className="portfolio-mono text-xs px-1.5 py-0.5 rounded bg-[var(--dil-color-surface)] border border-[var(--dil-color-border)] text-[var(--dil-color-primary-text)]">
                          {example.input}
                        </code>
                      </div>
                      <div>
                        <span className="font-semibold text-[var(--dil-color-muted-text)]">
                          Output:
                        </span>{" "}
                        <code className="portfolio-mono text-xs px-1.5 py-0.5 rounded bg-[var(--dil-color-surface)] border border-[var(--dil-color-border)] text-[var(--dil-color-primary-text)]">
                          {example.output}
                        </code>
                      </div>
                      {example.explanation ? (
                        <p className="text-xs text-[var(--dil-color-muted-text)]">
                          <strong>Explanation:</strong> {example.explanation}
                        </p>
                      ) : null}
                    </Card>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="portfolio-heading text-base font-bold text-[var(--dil-color-primary-text)]">
                    Constraints
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--dil-color-text)]">
                    {SAMPLE_QUESTION.constraints.map((constraint, idx) => (
                      <li key={idx} className="portfolio-mono text-xs sm:text-sm">
                        {constraint}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-sm text-[var(--dil-color-muted-text)]">
                No submissions yet. Run or submit a solution from the editor.
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Monaco Editor + Resizable Output */}
        <div
          id="editor-container"
          className="w-full lg:w-1/2 flex flex-col min-h-[640px] lg:min-h-0 lg:overflow-hidden bg-[var(--dil-color-surface)]"
        >
          {/* Toolbar */}
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)]">
            <div className="w-44">
              <Select
                aria-label="Programming language"
                value={language}
                onChange={(e) =>
                  handleLanguageChange(
                    e.target.value as keyof typeof LANGUAGE_CONFIG
                  )
                }
                className="bg-[var(--dil-color-surface)] border-2 border-[var(--dil-color-border)] text-sm"
              >
                {Object.entries(LANGUAGE_CONFIG).map(([key, config]) => (
                  <option key={key} value={key}>
                    {config.name}
                  </option>
                ))}
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleRunCode}
                disabled={isRunning}
                className="font-semibold"
              >
                {isRunning ? (
                  <Spinner size="xs" label="Running..." />
                ) : (
                  <FontAwesomeIcon icon={faPlay} className="w-3.5 h-3.5" />
                )}
                <span>{isRunning ? "Running..." : "Run Code"}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="font-semibold"
              >
                <FontAwesomeIcon icon={faUpload} className="w-3.5 h-3.5" />
                <span>Submit</span>
              </Button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 min-h-[340px] lg:min-h-0 overflow-hidden">
            <Editor
              height="100%"
              language={LANGUAGE_CONFIG[language].monaco}
              value={code}
              onChange={(value) => setCode(value || "")}
              theme={resolvedMode === "dark" ? "vs-dark" : "vs-light"}
              options={{
                fontSize: 14,
                fontFamily: '"JetBrains Mono", "Courier New", monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                wordWrap: "on",
                lineNumbers: "on",
                renderWhitespace: "selection",
                cursorBlinking: "smooth",
              }}
            />
          </div>

          {/* Resizable Divider */}
          <div
            onMouseDown={() => setIsResizing(true)}
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize output panel"
            className="h-1.5 bg-[var(--dil-color-border)] hover:bg-[var(--dil-color-primary)] cursor-ns-resize transition-colors shrink-0"
          />

          {/* Output Panel */}
          <div
            className="flex flex-col bg-[var(--dil-color-surface-subtle)] shrink-0"
            style={{ height: `${outputHeight}px` }}
          >
            <div className="px-4 py-2 border-b border-[var(--dil-color-border)] flex items-center justify-between">
              <span className="portfolio-mono text-xs font-bold uppercase tracking-wider text-[var(--dil-color-primary-text)]">
                Output
              </span>
              <IconButton
                type="button"
                variant="ghost"
                size="xs"
                aria-label="Clear output"
                onClick={() => setOutput("")}
                icon={<FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />}
                className="border-transparent shadow-none"
              />
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              <pre className="portfolio-mono text-xs sm:text-sm text-[var(--dil-color-text)] whitespace-pre-wrap">
                {output || "Run your code to see output here..."}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
