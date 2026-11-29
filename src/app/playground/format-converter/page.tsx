"use client";

import React, { useState } from "react";
import * as Papa from "papaparse";
import * as YAML from "yaml";
import { decode, encode } from "@toon-format/toon";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightArrowLeft,
  faArrowsRotate,
  faCalculator,
  faCircleExclamation,
  faDownload,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import {
  Alert,
  Badge,
  Button,
  Card,
  FileInput,
  Label,
  Select,
  TextArea,
} from "dil-ui";

import PlaygroundShell from "../components/PlaygroundShell";

type DelimitedRow = Record<string, string | string[] | undefined>;
type XmlValue = string | { [key: string]: XmlValue | XmlValue[] };

function parseDelimited(text: string, delimiter?: string): DelimitedRow[] {
  return Papa.parse<DelimitedRow>(text, {
    header: true,
    delimiter,
    skipEmptyLines: true,
  }).data;
}

function parseXML(text: string): XmlValue {
  const parser = new DOMParser();
  const xml = parser.parseFromString(text, "text/xml");
  const parserErrors = xml.getElementsByTagName("parsererror");
  if (parserErrors.length > 0) {
    const sampleError = parser
      .parseFromString("<", "text/xml")
      .getElementsByTagName("parsererror")[0];
    if (
      Array.from(parserErrors).some(
        (node) => node.namespaceURI === sampleError?.namespaceURI
      )
    ) {
      throw new Error("Invalid XML");
    }
  }

  function xmlToJson(element: Element): XmlValue {
    const children = Array.from(element.children);
    const textContent = Array.from(element.childNodes)
      .filter((child) => child.nodeType === Node.TEXT_NODE)
      .map((child) => child.textContent?.trim() ?? "")
      .join("");
    if (textContent && children.length === 0) return textContent;

    const fields: Record<string, XmlValue | XmlValue[]> = Object.create(null);
    for (const attribute of element.attributes) {
      fields["@" + attribute.name] = attribute.value;
    }
    for (const child of children) {
      const name = child.nodeName;
      const value = xmlToJson(child);
      const previous = fields[name];
      if (Array.isArray(previous)) {
        previous.push(value);
      } else {
        fields[name] = previous === undefined ? value : [previous, value];
      }
    }
    return fields;
  }

  return xmlToJson(xml.documentElement);
}

function jsonToXML(value: unknown): string {
  function toXML(data: unknown, name: string): string {
    if (Array.isArray(data)) {
      return data.map((item: unknown) => toXML(item, name)).join("");
    }

    const content =
      typeof data === "object" && data !== null
        ? Object.entries(data)
            .map(([key, item]) => toXML(item, key))
            .join("")
        : String(data)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;");
    return "<" + name + ">" + content + "</" + name + ">";
  }

  return '<?xml version="1.0" encoding="UTF-8"?>\n' + toXML(value, "root");
}

const FORMATS = [
  "csv",
  "json",
  "json-compact",
  "yaml",
  "xml",
  "tsv",
  "toon",
] as const;

function getFileExtension(format: string) {
  if (format === "json-compact") return ".json";
  return `.${format}`;
}

function estimateTokens(text: string) {
  if (!text) return 0;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const chars = text.length;
  return Math.ceil(Math.max(words / 0.75, chars / 4));
}

export default function FileConverter() {
  const [inputFormat, setInputFormat] = useState("csv");
  const [outputFormat, setOutputFormat] = useState("json");
  const [inputData, setInputData] = useState("");
  const [outputData, setOutputData] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const handleFilesChange = (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setInputData((event.target?.result as string) || "");
      setError("");
      setOutputData("");
    };
    reader.readAsText(file);
  };

  const swapFormats = () => {
    setInputFormat(outputFormat);
    setOutputFormat(inputFormat);
    if (outputData) {
      setInputData(outputData);
      setOutputData("");
    }
    setError("");
  };

  const convert = () => {
    try {
      setError("");
      let data: unknown;

      switch (inputFormat) {
        case "csv":
          data = parseDelimited(inputData);
          break;
        case "tsv":
          data = parseDelimited(inputData, "\t");
          break;
        case "json":
        case "json-compact":
          data = JSON.parse(inputData);
          break;
        case "yaml":
          data = YAML.parse(inputData);
          break;
        case "xml":
          data = parseXML(inputData);
          break;
        case "toon":
          data = decode(inputData);
          break;
        default:
          throw new Error("Unsupported input format");
      }

      let result: string | undefined;
      switch (outputFormat) {
        case "json":
          result = JSON.stringify(data, null, 2);
          break;
        case "json-compact":
          result = JSON.stringify(data);
          break;
        case "yaml":
          result = YAML.stringify(data);
          break;
        case "csv":
          result = Papa.unparse(Array.isArray(data) ? data : [data]);
          break;
        case "tsv":
          result = Papa.unparse(Array.isArray(data) ? data : [data], {
            delimiter: "\t",
          });
          break;
        case "xml":
          result = jsonToXML(data);
          break;
        case "toon":
          result = encode(data);
          break;
        default:
          throw new Error("Unsupported output format");
      }

      if (result === undefined) throw new Error("Input has no value to convert");
      setOutputData(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not convert this input";
      setError("Conversion error: " + message);
      setOutputData("");
    }
  };

  const downloadOutput = () => {
    const blob = new Blob([outputData], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `converted${getFileExtension(outputFormat)}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PlaygroundShell
      title="Format Converter"
      retroTitle="[FORMAT_CONVERTER]"
      subtitle="Convert structured data between CSV, JSON, YAML, XML, TSV, and TOON locally in your browser."
      retroCommand="./convert --multi-format"
      icon={faArrowsRotate}
      maxWidth="6xl"
    >
      <Card padding="none" className="portfolio-card p-5 md:p-6 space-y-6">
        {/* Format selectors */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="converter-from" className="text-xs font-bold">
              From
            </Label>
            <Select
              id="converter-from"
              value={inputFormat}
              onChange={(e) => setInputFormat(e.target.value)}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            >
              {FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt.toUpperCase()}
                </option>
              ))}
            </Select>
          </div>

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={swapFormats}
            aria-label="Swap input and output formats"
            className="shrink-0"
          >
            <FontAwesomeIcon icon={faArrowRightArrowLeft} className="w-4 h-4" />
            <span>Swap</span>
          </Button>

          <div className="flex-1 space-y-1.5">
            <Label htmlFor="converter-to" className="text-xs font-bold">
              To
            </Label>
            <Select
              id="converter-to"
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value)}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            >
              {FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt.toUpperCase()}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {/* File Upload */}
        <FileInput
          id="converter-file-upload"
          accept={getFileExtension(inputFormat)}
          maxFiles={1}
          showPreview={false}
          label={
            fileName ||
            `Drop or click to upload ${inputFormat.toUpperCase()} file`
          }
          helperText="Files are parsed locally in your browser; nothing is uploaded to a server."
          onFilesChange={handleFilesChange}
          className="border-2 border-dashed border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] min-h-20 text-sm"
        />

        {/* Input / Output TextAreas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="converter-input"
                className="text-sm font-bold inline-flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
                <span>Input Data</span>
              </Label>
              <Badge variant="outline" className="normal-case tracking-normal">
                {`~${estimateTokens(inputData).toLocaleString()} tokens`}
              </Badge>
            </div>
            <TextArea
              id="converter-input"
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
              placeholder={`Paste your ${inputFormat.toUpperCase()} data here...`}
              rows={10}
              className="portfolio-mono bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm resize-y"
            />
            <p className="text-xs text-[var(--dil-color-muted-text)]">
              Chars: {inputData.length.toLocaleString()} &middot; Words:{" "}
              {inputData
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length.toLocaleString()}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <Label
                htmlFor="converter-output"
                className="text-sm font-bold inline-flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
                <span>Output Data</span>
              </Label>
              <Badge variant="outline" className="normal-case tracking-normal">
                {`~${estimateTokens(outputData).toLocaleString()} tokens`}
              </Badge>
            </div>
            <TextArea
              id="converter-output"
              value={outputData}
              readOnly
              placeholder="Converted data will appear here..."
              rows={10}
              className="portfolio-mono bg-[var(--dil-color-surface)] border-2 border-[var(--dil-color-border)] text-sm resize-y"
            />
            <p className="text-xs text-[var(--dil-color-muted-text)]">
              Chars: {outputData.length.toLocaleString()} &middot; Words:{" "}
              {outputData
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length.toLocaleString()}
            </p>
          </div>
        </div>

        {error ? (
          <Alert
            variant="danger"
            title="Conversion Failed"
            icon={<FontAwesomeIcon icon={faCircleExclamation} className="w-4 h-4" />}
          >
            {error}
          </Alert>
        ) : null}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={convert}
            disabled={!inputData}
            className="flex-1 font-bold"
          >
            <FontAwesomeIcon icon={faFileLines} className="w-4 h-4" />
            <span>Convert</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={downloadOutput}
            disabled={!outputData}
            className="flex-1 font-bold"
          >
            <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
            <span>Download</span>
          </Button>
        </div>

        {/* Supported conversions */}
        <div className="rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-4 space-y-3">
          <h2 className="portfolio-heading text-xs font-bold uppercase tracking-wider text-[var(--dil-color-primary-text)] flex items-center gap-2">
            <FontAwesomeIcon icon={faCalculator} className="w-3.5 h-3.5" />
            <span>Supported Conversions ({FORMATS.length * (FORMATS.length - 1)})</span>
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {FORMATS.map((from) =>
              FORMATS.filter((to) => to !== from).map((to) => (
                <Badge
                  key={`${from}-${to}`}
                  variant="outline"
                  className="text-[11px] normal-case tracking-normal"
                >
                  {`${from.toUpperCase()} → ${to.toUpperCase()}`}
                </Badge>
              ))
            )}
          </div>
        </div>
      </Card>
    </PlaygroundShell>
  );
}
