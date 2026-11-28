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
        <FontAwesomeIcon icon={faEdit} className="text-[#ffb000] text-xl" />
        <h2 className="text-2xl font-bold text-[#b45309] dark:text-[#ffb000]">
          Edit Bingo
        </h2>
      </div>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="bingo-title"
              className="text-sm font-bold text-accent-green"
            >
              Game Title
            </Label>
            <Input
              id="bingo-title"
              type="text"
              value={data.title || ""}
              onChange={(e) => handleFieldChange("title", e.target.value)}
              className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-accent-green/40 focus:border-accent-green font-mono text-sm placeholder:text-[#6b6b6b]"
              placeholder="Playground Bingo"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="bingo-theme"
              className="text-sm font-bold text-[#0086a8] dark:text-[#00d9ff]"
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
              className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-[#00d9ff]/40 focus:border-[#00d9ff] font-mono text-sm"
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
            className="text-sm font-bold text-[#dc2626] dark:text-[#ff6b6b]"
          >
            Subtitle / Instructions
          </Label>
          <TextArea
            id="bingo-subtitle"
            value={data.subtitle || ""}
            onChange={(e) => handleFieldChange("subtitle", e.target.value)}
            rows={3}
            className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-[#ff6b6b]/40 focus:border-[#ff6b6b] font-mono text-sm resize-none placeholder:text-[#6b6b6b]"
            placeholder="Click the matching tiles as you find them."
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label
              htmlFor="bingo-texts"
              className="text-sm font-bold text-[#0086a8] dark:text-[#00d9ff]"
            >
              <FontAwesomeIcon icon={faList} className="w-4 h-4" />
              Bingo Texts
            </Label>
            <span className="text-xs text-[#6b6b6b] dark:text-[#a0a0a0]">
              Add one text per line. Recommended: 25 or more.
            </span>
          </div>
          <TextArea
            id="bingo-texts"
            value={textValue}
            onChange={(e) => handleTextsChange(e.target.value)}
            rows={14}
            className="bg-[#f5f1e8] dark:bg-[#0a0a0a] border-2 border-[#00d9ff]/40 focus:border-[#00d9ff] font-mono text-sm resize-y placeholder:text-[#6b6b6b]"
            placeholder={"Ship it\nDebug\nDeploy\nRefactor"}
          />
        </div>

        <Card
          padding="md"
          className="rounded border-2 border-accent-green bg-accent-green/5 dark:bg-[#0a0a0a]"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-accent-green font-bold">
            Preview
          </p>
          <p className="mt-2 text-sm text-[#2a2a2a] dark:text-[#e0e0e0]">
            <span className="font-bold text-accent-green">
              {data.title || "Playground Bingo"}
            </span>
            <br />
            {data.subtitle || "Click the matching tiles as you find them."}
            <br />
            <span className="text-xs text-[#6b6b6b] dark:text-[#a0a0a0]">
              {data.texts.length} bingo texts saved
            </span>
          </p>
        </Card>
      </div>
    </div>
  );
}
