import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_PORTFOLIO_LOCALE,
  PORTFOLIO_LOCALES,
  PORTFOLIO_MESSAGES,
  getPortfolioMessages,
  isPortfolioLocale,
  parseStoredPortfolioLocale,
} from "./i18n.ts";

test("PORTFOLIO_LOCALES exposes en and id with full message key parity", () => {
  assert.deepEqual(PORTFOLIO_LOCALES, ["en", "id"]);
  assert.equal(DEFAULT_PORTFOLIO_LOCALE, "en");
  assert.equal(isPortfolioLocale("en"), true);
  assert.equal(isPortfolioLocale("id"), true);
  assert.equal(isPortfolioLocale("jp"), false);

  const enKeys = Object.keys(PORTFOLIO_MESSAGES.en).sort();
  const idKeys = Object.keys(PORTFOLIO_MESSAGES.id).sort();
  assert.deepEqual(idKeys, enKeys);

  for (const key of enKeys) {
    assert.ok(PORTFOLIO_MESSAGES.en[key].length > 0, `empty en key: ${key}`);
    assert.ok(PORTFOLIO_MESSAGES.id[key].length > 0, `empty id key: ${key}`);
  }
});

test("parseStoredPortfolioLocale normalizes valid locales and falls back to en", () => {
  assert.equal(parseStoredPortfolioLocale("id"), "id");
  assert.equal(parseStoredPortfolioLocale("EN"), "en");
  assert.equal(parseStoredPortfolioLocale("unknown"), "en");
  assert.equal(parseStoredPortfolioLocale(null), "en");

  assert.equal(getPortfolioMessages("id").navProjects, "Proyek");
});
