import assert from "node:assert/strict";
import test from "node:test";

import {
  HONEYPOT_HEADERS,
  HONEYPOT_PATH,
  buildBotDecoy,
  classifyClient,
  isSensitivePath,
  sanitizeProbePath,
} from "./honeypot.ts";

function headers(values) {
  const map = new Map(
    Object.entries(values).map(([key, value]) => [key.toLowerCase(), value])
  );
  return { get: (name) => map.get(name.toLowerCase()) ?? null };
}

const CHROME_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

test("isSensitivePath matches probed secret files by exact segment", () => {
  assert.equal(isSensitivePath("/.env"), true);
  assert.equal(isSensitivePath("/app/.git/config"), true);
  assert.equal(isSensitivePath("/CREDENTIALS"), true);
  assert.equal(isSensitivePath("/wp-login.php"), true);
});

test("isSensitivePath ignores ordinary routes and partial matches", () => {
  assert.equal(isSensitivePath("/"), false);
  assert.equal(isSensitivePath("/playground/clock"), false);
  assert.equal(isSensitivePath("/blog/my-secrets-of-go"), false);
  assert.equal(isSensitivePath(HONEYPOT_PATH), false);
});

test("classifyClient treats scanner user agents as bots", () => {
  assert.equal(
    classifyClient(headers({ "user-agent": "curl/8.5.0", accept: "*/*" })),
    "bot"
  );
  assert.equal(
    classifyClient(headers({ "user-agent": "python-requests/2.31" })),
    "bot"
  );
  assert.equal(classifyClient(headers({})), "bot");
});

test("classifyClient treats clients that do not accept HTML as bots", () => {
  assert.equal(
    classifyClient(
      headers({ "user-agent": CHROME_UA, accept: "application/json" })
    ),
    "bot"
  );
});

test("classifyClient treats a real browser navigation as a browser", () => {
  assert.equal(
    classifyClient(
      headers({
        "user-agent": CHROME_UA,
        accept: "text/html,application/xhtml+xml,*/*;q=0.8",
      })
    ),
    "browser"
  );
});

test("buildBotDecoy returns a clearly labelled dotenv-style decoy for .env probes", () => {
  const decoy = buildBotDecoy("/.env");
  assert.match(decoy.contentType, /^text\/plain/);
  assert.match(decoy.body, /honeypot/i);
  assert.match(decoy.body, /never gonna give you up/i);
});

test("buildBotDecoy returns valid JSON flagged as a honeypot for .json probes", () => {
  const decoy = buildBotDecoy("/config.json");
  assert.match(decoy.contentType, /^application\/json/);
  const parsed = JSON.parse(decoy.body);
  assert.equal(parsed.honeypot, true);
});

test("buildBotDecoy never echoes the probed path back into the body", () => {
  const decoy = buildBotDecoy("/<script>alert(1)</script>.env");
  assert.doesNotMatch(decoy.body, /<script>/);
});

test("HONEYPOT_HEADERS marks responses as non-indexable honeypot output", () => {
  assert.match(HONEYPOT_HEADERS["X-Robots-Tag"], /noindex/);
  assert.equal(HONEYPOT_HEADERS["X-Honeypot"], "rickrolled");
  assert.equal(HONEYPOT_HEADERS["Cache-Control"], "no-store");
});

test("sanitizeProbePath keeps printable ASCII paths and strips the rest", () => {
  assert.equal(sanitizeProbePath("/.env"), "/.env");
  assert.equal(sanitizeProbePath("/a\u0000b\nc"), "/abc");
  assert.equal(sanitizeProbePath("/ünïcode"), "/ncode");
});

test("sanitizeProbePath truncates long paths and falls back to /", () => {
  const result = sanitizeProbePath(`/${"a".repeat(300)}`);
  assert.ok(result.length <= 80);
  assert.equal(sanitizeProbePath(""), "/");
  assert.equal(sanitizeProbePath(null), "/");
});
