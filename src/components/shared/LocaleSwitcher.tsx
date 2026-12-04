"use client";

import { Button } from "dil-ui";

import { usePortfolioLocale } from "@/components/providers/PortfolioThemeProvider";
import { PORTFOLIO_LOCALES } from "@/lib/i18n";

export default function LocaleSwitcher() {
  const { locale, setLocale, t } = usePortfolioLocale();

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className="inline-flex items-center gap-1"
    >
      {PORTFOLIO_LOCALES.map((code) => (
        <Button
          key={code}
          type="button"
          size="xs"
          variant={locale === code ? "primary" : "outline"}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {code.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
