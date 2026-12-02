import assert from "node:assert/strict";
import test from "node:test";

import { SITE_DESTINATIONS, formatRequestedPath } from "./site-nav.ts";

test("formatRequestedPath returns the pathname unchanged when short", () => {
  assert.equal(formatRequestedPath("/missing/page"), "/missing/page");
});

test("formatRequestedPath falls back to / for empty values", () => {
  assert.equal(formatRequestedPath(""), "/");
  assert.equal(formatRequestedPath(null), "/");
  assert.equal(formatRequestedPath(undefined), "/");
});

test("formatRequestedPath truncates very long paths with an ellipsis", () => {
  const result = formatRequestedPath(`/${"a".repeat(200)}`);
  assert.equal(result.length, 64);
  assert.ok(result.endsWith("…"));
});

test("SITE_DESTINATIONS exposes unique ids and root-relative hrefs", () => {
  const ids = SITE_DESTINATIONS.map((destination) => destination.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const destination of SITE_DESTINATIONS) {
    assert.ok(destination.href.startsWith("/"), destination.href);
    assert.ok(destination.command.startsWith("cd /"), destination.command);
  }
});
