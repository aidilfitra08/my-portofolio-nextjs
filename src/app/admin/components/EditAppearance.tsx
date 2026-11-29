"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faDesktop,
  faMoon,
  faPalette,
  faRotateLeft,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Button, Card, themeRegistry } from "dil-ui";

import {
  PORTFOLIO_MODE_OPTIONS,
  PORTFOLIO_THEME_OPTIONS,
  type PortfolioAppearance,
  type PortfolioThemeMode,
  type PortfolioThemeName,
} from "@/lib/portfolio-theme";

interface EditAppearanceProps {
  value: PortfolioAppearance;
  savedValue: PortfolioAppearance;
  resolvedMode: "light" | "dark";
  onChange: (next: PortfolioAppearance) => void;
  onReset: () => void;
}

const MODE_ICON = {
  system: faDesktop,
  light: faSun,
  dark: faMoon,
} as const;

export default function EditAppearance({
  value,
  savedValue,
  resolvedMode,
  onChange,
  onReset,
}: EditAppearanceProps) {
  const hasUnsavedPreview =
    value.theme !== savedValue.theme || value.mode !== savedValue.mode;

  const handleThemeSelect = (theme: PortfolioThemeName) => {
    onChange({ ...value, theme });
  };

  const handleModeSelect = (mode: PortfolioThemeMode) => {
    onChange({ ...value, mode });
  };

  const activeThemeMeta =
    PORTFOLIO_THEME_OPTIONS.find((option) => option.id === value.theme) ??
    PORTFOLIO_THEME_OPTIONS[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <FontAwesomeIcon
            icon={faPalette}
            className="text-[var(--dil-color-primary-text)] text-xl"
          />
          <div>
            <h2 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-primary-text)]">
              Appearance &amp; Theme
            </h2>
            <p className="text-xs text-[var(--dil-color-muted-text)] mt-0.5">
              Choose the site-wide dil-ui preset, typography system, and color
              mode. Changes preview live immediately.
            </p>
          </div>
        </div>

        {hasUnsavedPreview ? (
          <Button type="button" variant="outline" size="sm" onClick={onReset}>
            <FontAwesomeIcon icon={faRotateLeft} className="w-3.5 h-3.5" />
            <span>Revert Preview</span>
          </Button>
        ) : null}
      </div>

      {hasUnsavedPreview ? (
        <div
          role="status"
          className="p-3 rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] text-xs text-[var(--dil-color-text)] flex flex-wrap items-center justify-between gap-2"
        >
          <span>
            Live preview active (<strong>{activeThemeMeta.label}</strong> ·{" "}
            <strong>{value.mode}</strong>). Click <strong>Save</strong> in the
            header to persist this theme to your portfolio store.
          </span>
        </div>
      ) : null}

      <fieldset className="space-y-3">
        <legend className="text-sm font-bold text-[var(--dil-color-text)]">
          Theme Preset &amp; Typography
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PORTFOLIO_THEME_OPTIONS.map((option) => {
            const isSelected = value.theme === option.id;
            const preset = themeRegistry[option.id];
            const swatches = [
              preset.light.colors.background,
              preset.dark.colors.background,
              preset.light.colors.primary,
            ];
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleThemeSelect(option.id)}
                className={`text-left p-4 cursor-pointer flex flex-col justify-between gap-4 rounded-[var(--dil-radius-md)] border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)] ${
                  isSelected
                    ? "border-[var(--dil-color-primary-text)] bg-[var(--dil-color-surface-subtle)] shadow-[var(--dil-shadow-sm)]"
                    : "border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="portfolio-heading font-bold text-base text-[var(--dil-color-text)]">
                      {option.label}
                    </span>
                    {isSelected ? (
                      <Badge
                        variant="primary"
                        className="inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                      >
                        <FontAwesomeIcon icon={faCheck} className="w-3 h-3" />
                        Active
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--dil-color-muted-text)]">
                    {option.tagline}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[var(--dil-color-border)]">
                  <p className="text-[11px] font-semibold text-[var(--dil-color-info-text)]">
                    {option.typography}
                  </p>
                  <div className="flex items-center gap-2" aria-hidden="true">
                    {swatches.map((hex, swatchIndex) => (
                      <span
                        key={`${option.id}-swatch-${swatchIndex}`}
                        className="w-5 h-5 rounded-full border border-[var(--dil-color-border)]"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-bold text-[var(--dil-color-text)]">
          Color Mode
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PORTFOLIO_MODE_OPTIONS.map((option) => {
            const isSelected = value.mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleModeSelect(option.id)}
                className={`text-left p-4 cursor-pointer rounded-[var(--dil-radius-md)] border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)] ${
                  isSelected
                    ? "border-[var(--dil-color-primary-text)] bg-[var(--dil-color-surface-subtle)] shadow-[var(--dil-shadow-xs)]"
                    : "border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-2 font-bold text-sm text-[var(--dil-color-text)]">
                    <FontAwesomeIcon
                      icon={MODE_ICON[option.id]}
                      className="w-4 h-4 text-[var(--dil-color-primary-text)]"
                    />
                    {option.label}
                  </span>
                  {option.id === "system" && isSelected ? (
                    <Badge
                      variant="outline"
                      className="whitespace-nowrap shrink-0"
                    >
                      Now: {resolvedMode}
                    </Badge>
                  ) : null}
                </div>
                <p className="text-xs text-[var(--dil-color-muted-text)] leading-relaxed">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </fieldset>

      <Card
        padding="none"
        className="portfolio-card p-6 space-y-4"
        aria-label="Live theme preview"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--dil-color-border)]">
          <span className="portfolio-mono text-xs uppercase tracking-widest text-[var(--dil-color-muted-text)] font-semibold">
            Live Theme Preview
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">{activeThemeMeta.label}</Badge>
            <Badge variant="secondary">{`Mode: ${value.mode} (${resolvedMode})`}</Badge>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-text)]">
            Backend Software Engineer{" "}
            <span className="text-[var(--dil-color-primary-text)] portfolio-brand-accent">
              AidilDev
            </span>
          </h3>
          <p className="text-sm md:text-base leading-relaxed text-[var(--dil-color-text)]">
            Typography, surface elevation, borders, and accent contrast flow
            directly from dil-ui theme tokens across every public section and
            admin editor. Inline code like{" "}
            <code className="portfolio-mono px-1.5 py-0.5 rounded bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] text-xs">
              theme=&quot;{value.theme}&quot;
            </code>{" "}
            stays crisp and legible.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button type="button" variant="primary" size="sm">
            Primary Action
          </Button>
          <Button type="button" variant="outline" size="sm">
            Secondary Action
          </Button>
          <Badge variant="outline">Spring Boot</Badge>
          <Badge variant="outline">PostgreSQL</Badge>
        </div>
      </Card>
    </div>
  );
}
