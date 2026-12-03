import assert from "node:assert/strict";
import test from "node:test";

import { PLAYGROUND_MENU_ITEMS } from "./playground-links.ts";

test("PLAYGROUND_MENU_ITEMS exposes unique /playground/* menu cards with names, categories, and icon keys", () => {
  assert.ok(
    PLAYGROUND_MENU_ITEMS.length >= 13,
    `Expected at least 13 playground cards, got ${PLAYGROUND_MENU_ITEMS.length}`,
  );

  const seenUrls = new Set();
  for (const item of PLAYGROUND_MENU_ITEMS) {
    assert.ok(item.name.trim().length > 0, "card name must be non-empty");
    assert.ok(item.category.trim().length > 0, "card category must be non-empty");
    assert.match(
      item.url,
      /^\/playground\/[a-z0-9-]+$/,
      `unexpected playground URL: ${item.url}`,
    );
    assert.equal(seenUrls.has(item.url), false, `duplicate URL: ${item.url}`);
    seenUrls.add(item.url);
    assert.ok(item.iconKey.length > 0, "iconKey must be non-empty");
  }
});
