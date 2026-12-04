import assert from "node:assert/strict";
import test from "node:test";

import {
  extractLinksFromRichText,
  parseRichTextBlocks,
  parseRichTextInline,
  sanitizeSafeUrl,
  validatePortfolioRichTextFields,
  validateSafeRichText,
} from "./safe-rich-text.ts";

test("sanitizeSafeUrl allows only http, https, and mailto URLs and blocks injection schemes", () => {
  assert.equal(
    sanitizeSafeUrl("https://www.aidildev.space/projects?id=1"),
    "https://www.aidildev.space/projects?id=1"
  );
  assert.equal(sanitizeSafeUrl("http://example.com"), "http://example.com/");
  assert.equal(
    sanitizeSafeUrl("mailto:aidil.fitra.work@gmail.com"),
    "mailto:aidil.fitra.work@gmail.com"
  );

  // Blocked XSS / dangerous protocols
  assert.equal(sanitizeSafeUrl("javascript:alert(1)"), null);
  assert.equal(sanitizeSafeUrl("JAVASCRIPT:alert(1)"), null);
  assert.equal(sanitizeSafeUrl("java\tscript:alert(1)"), null);
  assert.equal(sanitizeSafeUrl("data:text/html,<script>alert(1)</script>"), null);
  assert.equal(sanitizeSafeUrl("vbscript:msgbox(1)"), null);
  assert.equal(sanitizeSafeUrl("file:///etc/passwd"), null);
  assert.equal(sanitizeSafeUrl("//evil.example.com/phish"), null);
  assert.equal(sanitizeSafeUrl("not-a-url"), null);
  assert.equal(sanitizeSafeUrl(""), null);
});

test("parseRichTextInline parses bold, italic, inline code, and safe links while preserving plain text", () => {
  const nodes = parseRichTextInline(
    "Built **Spring Boot** & *Go* APIs with `PostgreSQL` at [CIMB Niaga](https://www.cimbniaga.co.id)."
  );

  assert.deepEqual(nodes, [
    { type: "text", value: "Built " },
    { type: "bold", value: "Spring Boot" },
    { type: "text", value: " & " },
    { type: "italic", value: "Go" },
    { type: "text", value: " APIs with " },
    { type: "code", value: "PostgreSQL" },
    { type: "text", value: " at " },
    {
      type: "link",
      label: "CIMB Niaga",
      href: "https://www.cimbniaga.co.id/",
    },
    { type: "text", value: "." },
  ]);
});

test("parseRichTextInline treats raw HTML tags, XSS payloads, and SQL-injection strings as literal text", () => {
  const htmlNodes = parseRichTextInline(
    '<script>alert("xss")</script> <img src=x onerror=alert(1)>'
  );
  assert.deepEqual(htmlNodes, [
    {
      type: "text",
      value: '<script>alert("xss")</script> <img src=x onerror=alert(1)>',
    },
  ]);

  // Unsafe link degrades to plain text (never a link node)
  const badLinkNodes = parseRichTextInline(
    "Click [here](javascript:alert(1)) or [me](data:text/html,hi)"
  );
  assert.equal(
    badLinkNodes.some((node) => node.type === "link"),
    false
  );
  assert.equal(
    badLinkNodes.map((n) => ("value" in n ? n.value : "")).join(""),
    "Click here or me"
  );

  // SQL-injection-shaped literal text stays plain text without breaking parsing
  const sqlText = "'; DROP TABLE portfolio_documents; --";
  assert.deepEqual(parseRichTextInline(sqlText), [
    { type: "text", value: sqlText },
  ]);

  // Inline code protects inner asterisks and brackets from formatting
  assert.deepEqual(parseRichTextInline("Use `a * b * c` and `**raw**`"), [
    { type: "text", value: "Use " },
    { type: "code", value: "a * b * c" },
    { type: "text", value: " and " },
    { type: "code", value: "**raw**" },
  ]);
});

test("parseRichTextBlocks parses paragraphs, bullet lists, and ordered lists cleanly", () => {
  const input = [
    "Intro with **bold** text.",
    "",
    "- First *bullet* item",
    "- Second `code` item",
    "",
    "1. Step one",
    "2. Step [two](https://example.com)",
  ].join("\n");

  const blocks = parseRichTextBlocks(input);
  assert.equal(blocks.length, 3);
  assert.equal(blocks[0].type, "paragraph");
  assert.equal(blocks[1].type, "bullet-list");
  assert.equal(blocks[1].items.length, 2);
  assert.equal(blocks[2].type, "ordered-list");
  assert.equal(blocks[2].items.length, 2);
});

test("validateSafeRichText rejects unsafe link URLs, NUL bytes, and oversized input", () => {
  const ok = validateSafeRichText(
    "Reduced latency with **Go** (`100ms`) — see [case study](https://example.com).\r\n",
    { fieldName: "description" }
  );
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.value.includes("\r"), false);
  }

  const xssLink = validateSafeRichText("Visit [now](javascript:alert(1))", {
    fieldName: "header.description",
  });
  assert.equal(xssLink.ok, false);
  if (!xssLink.ok) {
    assert.match(xssLink.error, /unsafe url|protocol/i);
  }

  const nulByte = validateSafeRichText("hello\u0000world", {
    fieldName: "description",
  });
  assert.equal(nulByte.ok, false);

  const tooLong = validateSafeRichText("a".repeat(5001), {
    fieldName: "description",
    maxLength: 5000,
  });
  assert.equal(tooLong.ok, false);

  assert.deepEqual(
    extractLinksFromRichText(
      "Check [a](https://a.com) and [b](javascript:void(0))"
    ),
    [
      { label: "a", rawUrl: "https://a.com", safeUrl: "https://a.com/" },
      { label: "b", rawUrl: "javascript:void(0)", safeUrl: null },
    ]
  );
});

test("validatePortfolioRichTextFields validates header bio, experience items, and project descriptions", () => {
  const validPayload = {
    header: {
      greeting: "Hello,",
      name: "Aidil",
      title: "Backend Software Engineer",
      description: "Building **Spring Boot** APIs with `MySQL`.",
      location: "Indonesia",
    },
    skills: [],
    education: [],
    experience: [
      {
        title: "Backend Developer",
        company: "CIMB Niaga",
        location: "Jakarta",
        startDate: "Mar 2026",
        endDate: "Present",
        responsibilities: [
          "Optimized **MySQL** queries and [Argo CD](https://argo-cd.readthedocs.io) deploys.",
        ],
      },
    ],
    projects: [
      {
        name: "dil-ui",
        tech: "React, TypeScript",
        description: "- Theme presets\n- `Tailwind CSS v4`",
        github: "https://github.com/aidilfitra08/dil-ui",
        live: "https://www.npmjs.com/package/dil-ui",
        image: "",
      },
    ],
  };

  const validResult = validatePortfolioRichTextFields(validPayload);
  assert.equal(validResult.ok, true);

  const invalidExp = {
    ...validPayload,
    experience: [
      {
        ...validPayload.experience[0],
        responsibilities: ["See [bad](javascript:alert(1))"],
      },
    ],
  };
  const invalidExpResult = validatePortfolioRichTextFields(invalidExp);
  assert.equal(invalidExpResult.ok, false);
  if (!invalidExpResult.ok) {
    assert.match(invalidExpResult.error, /experience\[0\]\.responsibilities\[0\]/i);
  }

  const invalidProjectUrl = {
    ...validPayload,
    projects: [
      {
        ...validPayload.projects[0],
        live: "javascript:alert(1)",
      },
    ],
  };
  const invalidProjectUrlResult =
    validatePortfolioRichTextFields(invalidProjectUrl);
  assert.equal(invalidProjectUrlResult.ok, false);

  const validWithExtras = validatePortfolioRichTextFields({
    ...validPayload,
    header: { ...validPayload.header, avatarUrl: "/avatar.png" },
    metrics: [{ label: "Shipped Projects", value: 7, suffix: "+" }],
    faqs: [{ question: "Stack?", answer: "Built with **Java** & `Go`." }],
    certifications: [
      {
        name: "Cloud Cert",
        issuer: "AWS",
        date: "2026",
        credentialUrl: "https://example.com/cert",
      },
    ],
  });
  assert.equal(validWithExtras.ok, true);

  const invalidCertUrl = validatePortfolioRichTextFields({
    ...validPayload,
    certifications: [
      {
        name: "Bad Cert",
        issuer: "Bad",
        date: "2026",
        credentialUrl: "javascript:alert(1)",
      },
    ],
  });
  assert.equal(invalidCertUrl.ok, false);
});
