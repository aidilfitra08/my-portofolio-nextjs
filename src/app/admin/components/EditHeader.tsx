"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faUser } from "@fortawesome/free-solid-svg-icons";
import { Card, Input, Label, TextArea } from "dil-ui";
import CVUpload from "./CVUpload";

import type { HeaderData } from "@/lib/portfolio-types";

interface EditHeaderProps {
  data: HeaderData;
  onChange: (data: HeaderData) => void;
}

export default function EditHeader({ data, onChange }: EditHeaderProps) {
  const handleChange = (field: keyof HeaderData, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon
          icon={faEdit}
          className="text-[var(--dil-color-primary-text)] text-xl"
        />
        <h2 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-primary-text)]">
          Edit Header / About Section
        </h2>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label
            htmlFor="header-greeting"
            className="text-sm font-bold text-[var(--dil-color-primary-text)]"
          >
            Greeting
          </Label>
          <Input
            id="header-greeting"
            type="text"
            value={data.greeting}
            onChange={(e) => handleChange("greeting", e.target.value)}
            className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="header-name"
            className="text-sm font-bold text-[var(--dil-color-primary-text)]"
          >
            <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
            Full Name
          </Label>
          <Input
            id="header-name"
            type="text"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="header-title"
            className="text-sm font-bold text-[var(--dil-color-info-text)]"
          >
            Professional Title
          </Label>
          <Input
            id="header-title"
            type="text"
            value={data.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="header-description"
            className="text-sm font-bold text-[var(--dil-color-secondary-text)]"
          >
            Description / Bio
          </Label>
          <TextArea
            id="header-description"
            value={data.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={5}
            className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm resize-none"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="cv-file-input"
            className="text-sm font-bold text-[var(--dil-color-primary-text)]"
          >
            CV (PDF)
          </Label>
          <CVUpload
            currentUrl={data.cvUrl}
            onUploaded={(url) =>
              onChange({
                ...data,
                cvUrl: url,
              })
            }
          />
        </div>

        <Card
          padding="md"
          className="mt-8 portfolio-card bg-[var(--dil-color-surface-subtle)]"
        >
          <p className="portfolio-mono text-xs text-[var(--dil-color-primary-text)] font-bold uppercase tracking-widest mb-2">
            PREVIEW
          </p>
          <p className="text-sm">
            <span className="text-[var(--dil-color-text)]">{data.greeting}</span>
            <br />
            <span className="portfolio-heading text-lg font-bold text-[var(--dil-color-primary-text)]">
              {data.name}
            </span>
            <br />
            <span className="text-[var(--dil-color-secondary-text)] font-semibold">
              {data.title}
            </span>
            {data.cvUrl ? (
              <>
                <br />
                <span className="portfolio-mono text-xs text-[var(--dil-color-info-text)]">
                  CV: {data.cvUrl}
                </span>
              </>
            ) : null}
          </p>
        </Card>
      </div>
    </div>
  );
}
