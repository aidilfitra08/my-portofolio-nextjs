"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faUser } from "@fortawesome/free-solid-svg-icons";
import { Badge, Card, Input, Label } from "dil-ui";
import SafeRichText from "@/components/shared/SafeRichText";
import CVUpload from "./CVUpload";
import FormattedTextEditor from "./FormattedTextEditor";

import type { HeaderData } from "@/lib/portfolio-types";

interface EditHeaderProps {
  data: HeaderData;
  onChange: (data: HeaderData) => void;
}

export default function EditHeader({ data, onChange }: EditHeaderProps) {
  const handleChange = (
    field: Exclude<keyof HeaderData, "highlights">,
    value: string
  ) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleHighlightsChange = (raw: string) => {
    const parsed = raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    onChange({
      ...data,
      highlights: parsed,
    });
  };

  const highlightsText = (data.highlights ?? []).join(", ");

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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              htmlFor="header-location"
              className="text-sm font-bold text-[var(--dil-color-danger-text)]"
            >
              Location
            </Label>
            <Input
              id="header-location"
              type="text"
              value={data.location}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="Indonesia"
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="header-description"
            className="text-sm font-bold text-[var(--dil-color-secondary-text)]"
          >
            Description / Bio
          </Label>
          <FormattedTextEditor
            id="header-description"
            value={data.description}
            onChange={(updated) => handleChange("description", updated)}
            rows={5}
            allowLists
            placeholder="Write your bio using **bold**, *italic*, `code`, [links](https://...), or lists..."
          />
        </div>

        {/* Hero Profile Snapshot & Status fields */}
        <div className="pt-4 border-t border-[var(--dil-color-border)] space-y-4">
          <div>
            <h3 className="portfolio-heading text-base font-bold text-[var(--dil-color-text)]">
              Hero Profile Snapshot &amp; Status
            </h3>
            <p className="text-xs text-[var(--dil-color-muted-text)] mt-0.5">
              Displayed in the Hero snapshot card (Neo-Brutalism /
              Glassmorphism) and interactive Terminal status.
            </p>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="header-avatar-url"
              className="text-sm font-bold text-[var(--dil-color-info-text)]"
            >
              Avatar URL (optional)
            </Label>
            <Input
              id="header-avatar-url"
              type="text"
              value={data.avatarUrl ?? ""}
              onChange={(e) => handleChange("avatarUrl", e.target.value)}
              placeholder="/avatar.png or https://... (leave blank for monogram fallback)"
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="header-availability"
                className="text-sm font-bold text-[var(--dil-color-primary-text)]"
              >
                Availability / Status Badge
              </Label>
              <Input
                id="header-availability"
                type="text"
                value={data.availability ?? ""}
                onChange={(e) => handleChange("availability", e.target.value)}
                placeholder="Open to collaboration"
                className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="header-focus"
                className="text-sm font-bold text-[var(--dil-color-info-text)]"
              >
                Primary Focus
              </Label>
              <Input
                id="header-focus"
                type="text"
                value={data.focus ?? ""}
                onChange={(e) => handleChange("focus", e.target.value)}
                placeholder="Backend & Enterprise APIs"
                className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="header-strengths"
              className="text-sm font-bold text-[var(--dil-color-secondary-text)]"
            >
              Key Strengths
            </Label>
            <Input
              id="header-strengths"
              type="text"
              value={data.strengths ?? ""}
              onChange={(e) => handleChange("strengths", e.target.value)}
              placeholder="SQL Tuning · Async Services · Observability"
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="header-highlights"
              className="text-sm font-bold text-[var(--dil-color-primary-text)]"
            >
              Core Stack Highlights (comma-separated)
            </Label>
            <Input
              id="header-highlights"
              type="text"
              value={highlightsText}
              onChange={(e) => handleHighlightsChange(e.target.value)}
              placeholder="Java (Spring Boot), Go, PostgreSQL, Docker"
              className="bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
            />
            <p className="text-[11px] text-[var(--dil-color-muted-text)]">
              Leave blank to automatically pull highlights from your Skills
              section.
            </p>
          </div>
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
          <div className="text-sm space-y-2">
            <div>
              <span className="text-[var(--dil-color-text)]">
                {data.greeting}
              </span>
              <br />
              <span className="portfolio-heading text-lg font-bold text-[var(--dil-color-primary-text)]">
                {data.name}
              </span>
              <br />
              <span className="text-[var(--dil-color-secondary-text)] font-semibold">
                {data.title}
              </span>
            </div>
            <SafeRichText
              content={data.description}
              className="text-sm text-[var(--dil-color-text)] pt-1"
            />
            {(data.highlights?.length ?? 0) > 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {data.highlights?.map((item, idx) => (
                  <Badge
                    key={`${item}-${idx}`}
                    variant="outline"
                    className="normal-case tracking-normal"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            ) : null}
            {data.cvUrl ? (
              <p className="portfolio-mono text-xs text-[var(--dil-color-info-text)]">
                CV: {data.cvUrl}
              </p>
            ) : null}
          </div>
        </Card>
      </div>
    </div>
  );
}
