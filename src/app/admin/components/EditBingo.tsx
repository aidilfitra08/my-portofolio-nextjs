"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faList, faPalette } from "@fortawesome/free-solid-svg-icons";
import { Card, Input, Label, Select, TextArea } from "dil-ui";
import { BINGO_THEMES } from "@/lib/bingo";

import type { BingoData } from "@/lib/portfolio-types";

interface EditBingoProps {
  data: BingoData;
  onChange: (data: BingoData) => void;
}

export default function EditBingo({ data, onChange }: EditBingoProps) {
  const [textValue, setTextValue] = useState(data.texts.join("\n"));

  const handleFieldChange = (
    field: Exclude<keyof BingoData, "texts">,
    value: string
  ) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleTextsChange = (value: string) => {
    setTextValue(value);

    const texts = value
      .split("\n")
      .map((text) => text.trim())
      .filter(Boolean);

    onChange({
      ...data,
      texts,
    });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon
          icon={faEdit}
          className="text-[var(--dil-color-secondary-text)] text-xl"
        />
        <h2 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-secondary-text)]">
          Edit Bingo
        </h2>
      </div>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="bingo-title"
              className="text-sm font-bold text-[var(--dil-color-primary-text)]"
            >
              Game Title
            </Label>
            <Input
              id="bingo-title"
              type="text"
              value={data.title || ""}
              onChange={(e) => handleFieldChange("title", e.target.value)}
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
              placeholder="Playground Bingo"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="bingo-theme"
              className="text-sm font-bold text-[var(--dil-color-info-text)]"
            >
              <FontAwesomeIcon icon={faPalette} className="w-4 h-4" />
              Default Theme
            </Label>
            <Select
              id="bingo-theme"
              value={data.defaultThemeId || BINGO_THEMES[0].id}
              onChange={(e) =>
                handleFieldChange("defaultThemeId", e.target.value)
              }
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            >
              {BINGO_THEMES.map((theme) => (
                <option key={theme.id} value={theme.id}>
                  {theme.name}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="bingo-subtitle"
            className="text-sm font-bold text-[var(--dil-color-danger-text)]"
          >
            Subtitle / Instructions
          </Label>
          <TextArea
            id="bingo-subtitle"
            value={data.subtitle || ""}
            onChange={(e) => handleFieldChange("subtitle", e.target.value)}
            rows={3}
            className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm resize-none"
            placeholder="Click the matching tiles as you find them."
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label
              htmlFor="bingo-texts"
              className="text-sm font-bold text-[var(--dil-color-info-text)]"
            >
              <FontAwesomeIcon icon={faList} className="w-4 h-4" />
              Bingo Texts
            </Label>
            <span className="text-xs text-[var(--dil-color-muted-text)]">
              Add one text per line. Recommended: 25 or more.
            </span>
          </div>
          <TextArea
            id="bingo-texts"
            value={textValue}
            onChange={(e) => handleTextsChange(e.target.value)}
            rows={14}
            className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm resize-y"
            placeholder={"Ship it\nDebug\nDeploy\nRefactor"}
          />
        </div>

        <Card
          padding="md"
          className="portfolio-card bg-[var(--dil-color-surface-subtle)]"
        >
          <p className="portfolio-mono text-xs uppercase tracking-[0.35em] text-[var(--dil-color-primary-text)] font-bold">
            Preview
          </p>
          <p className="mt-2 text-sm text-[var(--dil-color-text)]">
            <span className="font-bold text-[var(--dil-color-primary-text)]">
              {data.title || "Playground Bingo"}
            </span>
            <br />
            {data.subtitle || "Click the matching tiles as you find them."}
            <br />
            <span className="text-xs text-[var(--dil-color-muted-text)]">
              {data.texts.length} bingo texts saved
            </span>
          </p>
        </Card>
      </div>
    </div>
  );
}
