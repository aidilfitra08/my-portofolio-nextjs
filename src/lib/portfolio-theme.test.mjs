import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_PORTFOLIO_APPEARANCE,
  PORTFOLIO_MODE_OPTIONS,
  PORTFOLIO_THEME_OPTIONS,
  isPortfolioThemeMode,
  isPortfolioThemeName,
  normalizePortfolioAppearance,
  validatePortfolioAppearance,
} from "./portfolio-theme.ts";

test("theme and mode guards accept only supported dil-ui presets and modes", () => {
  assert.equal(isPortfolioThemeName("retroterminal"), true);
  assert.equal(isPortfolioThemeName("neobrutalism"), true);
  assert.equal(isPortfolioThemeName("glassmorphism"), true);
  assert.equal(isPortfolioThemeName("editorial"), true);
  assert.equal(isPortfolioThemeName("minimal"), true);
  assert.equal(isPortfolioThemeName("nordic"), true);
  assert.equal(isPortfolioThemeName("unknown"), false);
  assert.equal(isPortfolioThemeName(""), false);
  assert.equal(isPortfolioThemeName(null), false);

  assert.equal(isPortfolioThemeMode("system"), true);
  assert.equal(isPortfolioThemeMode("light"), true);
  assert.equal(isPortfolioThemeMode("dark"), true);
  assert.equal(isPortfolioThemeMode("auto"), false);
  assert.equal(isPortfolioThemeMode(undefined), false);
});

test("normalizePortfolioAppearance falls back safely for missing or malformed input", () => {
  assert.deepEqual(
    normalizePortfolioAppearance(undefined),
    DEFAULT_PORTFOLIO_APPEARANCE
  );
  assert.deepEqual(
    normalizePortfolioAppearance(null),
    DEFAULT_PORTFOLIO_APPEARANCE
  );
  assert.deepEqual(
    normalizePortfolioAppearance("neobrutalism"),
    DEFAULT_PORTFOLIO_APPEARANCE
  );
  assert.deepEqual(
    normalizePortfolioAppearance({ theme: "invalid", mode: "dark" }),
    {
      theme: "retroterminal",
      mode: "dark",
    }
  );
  assert.deepEqual(
    normalizePortfolioAppearance({ theme: "glassmorphism", mode: "invalid" }),
    {
      theme: "glassmorphism",
      mode: "system",
    }
  );
  assert.deepEqual(
    normalizePortfolioAppearance({ theme: "neobrutalism", mode: "light" }),
    {
      theme: "neobrutalism",
      mode: "light",
    }
  );
});

test("validatePortfolioAppearance allows undefined for backward compatibility and rejects invalid values", () => {
  const omitted = validatePortfolioAppearance(undefined);
  assert.equal(omitted.ok, true);
  if (omitted.ok) {
    assert.deepEqual(omitted.value, DEFAULT_PORTFOLIO_APPEARANCE);
  }

  const valid = validatePortfolioAppearance({
    theme: "glassmorphism",
    mode: "dark",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.deepEqual(valid.value, { theme: "glassmorphism", mode: "dark" });
  }

  const badType = validatePortfolioAppearance("dark");
  assert.equal(badType.ok, false);

  const badTheme = validatePortfolioAppearance({
    theme: "<script>alert(1)</script>",
    mode: "light",
  });
  assert.equal(badTheme.ok, false);

  const badMode = validatePortfolioAppearance({
    theme: "neobrutalism",
    mode: "midnight",
  });
  assert.equal(badMode.ok, false);
});

test("theme and mode metadata options expose all supported choices", () => {
  assert.deepEqual(
    PORTFOLIO_THEME_OPTIONS.map((option) => option.id),
    ["retroterminal", "neobrutalism", "glassmorphism", "editorial", "minimal", "nordic"]
  );
  assert.deepEqual(
    PORTFOLIO_MODE_OPTIONS.map((option) => option.id),
    ["system", "light", "dark"]
  );
});
