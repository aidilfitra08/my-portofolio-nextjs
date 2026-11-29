"use client";

import {
  faCalculator,
  faDollarSign,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Alert, Badge, Button, Card, Input, Label, TextArea } from "dil-ui";
import { useMemo, useState } from "react";

import PlaygroundShell from "../components/PlaygroundShell";

const MODELS = [
  { name: "GPT-4 Turbo", input: 10.0, output: 30.0 },
  { name: "GPT-4", input: 30.0, output: 60.0 },
  { name: "GPT-3.5 Turbo", input: 0.5, output: 1.5 },
  { name: "Claude 3.5 Sonnet", input: 3.0, output: 15.0 },
  { name: "Claude 3 Opus", input: 15.0, output: 75.0 },
  { name: "Claude 3 Haiku", input: 0.25, output: 1.25 },
] as const;

function estimateTokens(text: string) {
  if (!text) return 0;
  const words = text.trim().split(/\s+/).length;
  const chars = text.length;
  return Math.ceil(Math.max(words / 0.75, chars / 4));
}

export default function TokenCalculatorPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [inputPricePer1M, setInputPricePer1M] = useState("3.00");
  const [outputPricePer1M, setOutputPricePer1M] = useState("15.00");
  const [selectedPreset, setSelectedPreset] = useState<string>(
    "Claude 3.5 Sonnet"
  );

  const calculations = useMemo(() => {
    const inputTokens = estimateTokens(inputText);
    const outputTokens = estimateTokens(outputText);
    const inputPrice = parseFloat(inputPricePer1M) || 0;
    const outputPrice = parseFloat(outputPricePer1M) || 0;
    const inputCost = (inputTokens / 1_000_000) * inputPrice;
    const outputCost = (outputTokens / 1_000_000) * outputPrice;
    const totalCost = inputCost + outputCost;
    return {
      inputTokens,
      outputTokens,
      inputCost: inputCost.toFixed(6),
      outputCost: outputCost.toFixed(6),
      totalCost: totalCost.toFixed(6),
      totalTokens: inputTokens + outputTokens,
    };
  }, [inputText, outputText, inputPricePer1M, outputPricePer1M]);

  const loadPreset = (model: (typeof MODELS)[number]) => {
    setSelectedPreset(model.name);
    setInputPricePer1M(model.input.toFixed(2));
    setOutputPricePer1M(model.output.toFixed(2));
  };

  return (
    <PlaygroundShell
      title="LLM Token Counter"
      retroTitle="[LLM_TOKEN_COUNTER]"
      subtitle="Estimate prompt and completion token counts alongside per-million API cost."
      retroCommand="./calc --tokens --cost"
      icon={faCalculator}
      maxWidth="6xl"
    >
      <Card padding="none" className="portfolio-card p-5 md:p-6 space-y-6">
        {/* Model presets */}
        <div className="space-y-3">
          <h2 className="portfolio-heading text-sm font-bold text-[var(--dil-color-primary-text)] uppercase tracking-wider">
            Model Presets
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {MODELS.map((model) => (
              <Button
                key={model.name}
                type="button"
                variant={selectedPreset === model.name ? "primary" : "outline"}
                size="sm"
                onClick={() => loadPreset(model)}
                className="text-xs font-semibold truncate"
              >
                {model.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Pricing inputs */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="token-input-price" className="text-xs font-bold">
              Input Price per 1M Tokens ($)
            </Label>
            <Input
              id="token-input-price"
              type="number"
              step="0.01"
              value={inputPricePer1M}
              onChange={(e) => {
                setSelectedPreset("");
                setInputPricePer1M(e.target.value);
              }}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="token-output-price" className="text-xs font-bold">
              Output Price per 1M Tokens ($)
            </Label>
            <Input
              id="token-output-price"
              type="number"
              step="0.01"
              value={outputPricePer1M}
              onChange={(e) => {
                setSelectedPreset("");
                setOutputPricePer1M(e.target.value);
              }}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            />
          </div>
        </div>

        {/* Textareas */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="token-input-text"
                className="text-sm font-bold inline-flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
                <span>Input Text (Prompt)</span>
              </Label>
              <Badge variant="outline" className="normal-case tracking-normal">
                {`${calculations.inputTokens.toLocaleString()} tokens`}
              </Badge>
            </div>
            <TextArea
              id="token-input-text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your prompt here..."
              rows={9}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm resize-y"
            />
            <p className="text-xs text-[var(--dil-color-muted-text)]">
              Characters: {inputText.length.toLocaleString()} &middot; Words:{" "}
              {inputText
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length.toLocaleString()}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="token-output-text"
                className="text-sm font-bold inline-flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
                <span>Output Text (Response)</span>
              </Label>
              <Badge variant="outline" className="normal-case tracking-normal">
                {`${calculations.outputTokens.toLocaleString()} tokens`}
              </Badge>
            </div>
            <TextArea
              id="token-output-text"
              value={outputText}
              onChange={(e) => setOutputText(e.target.value)}
              placeholder="Paste model response here..."
              rows={9}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm resize-y"
            />
            <p className="text-xs text-[var(--dil-color-muted-text)]">
              Characters: {outputText.length.toLocaleString()} &middot; Words:{" "}
              {outputText
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4 space-y-3">
          <h2 className="portfolio-heading text-sm font-bold text-[var(--dil-color-primary-text)] flex items-center gap-2 uppercase tracking-wider">
            <FontAwesomeIcon icon={faDollarSign} className="w-3.5 h-3.5" />
            <span>Summary</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]">
              <div className="text-xs text-[var(--dil-color-muted-text)]">
                Input Tokens
              </div>
              <div className="portfolio-mono text-xl font-bold text-[var(--dil-color-text)] mt-1">
                {calculations.inputTokens.toLocaleString()}
              </div>
              <div className="portfolio-mono text-xs text-[var(--dil-color-muted-text)]">
                ${calculations.inputCost}
              </div>
            </div>

            <div className="p-3 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]">
              <div className="text-xs text-[var(--dil-color-muted-text)]">
                Output Tokens
              </div>
              <div className="portfolio-mono text-xl font-bold text-[var(--dil-color-text)] mt-1">
                {calculations.outputTokens.toLocaleString()}
              </div>
              <div className="portfolio-mono text-xs text-[var(--dil-color-muted-text)]">
                ${calculations.outputCost}
              </div>
            </div>

            <div className="p-3 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]">
              <div className="text-xs text-[var(--dil-color-muted-text)]">
                Total Tokens
              </div>
              <div className="portfolio-mono text-xl font-bold text-[var(--dil-color-text)] mt-1">
                {calculations.totalTokens.toLocaleString()}
              </div>
            </div>

            <div className="p-3 rounded-[var(--dil-radius-sm)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-primary)] text-[var(--dil-color-primary-foreground)]">
              <div className="text-xs font-semibold opacity-90">Total Cost</div>
              <div className="portfolio-mono text-xl font-bold mt-1">
                ${calculations.totalCost}
              </div>
            </div>
          </div>
        </div>

        <Alert variant="info" title="Estimation Note" className="text-xs">
          Token counts are approximated (~1 token &approx; 4 characters or 0.75
          words). For exact billing counts, verify with your model
          provider&apos;s official tokenizer.
        </Alert>
      </Card>
    </PlaygroundShell>
  );
}
