import assert from "node:assert/strict";
import test from "node:test";

import {
  buildPortfolioStructuredData,
  getSiteUrl,
  serializeJsonLd,
  stripRichTextSyntax,
} from "./site-config.ts";

test("stripRichTextSyntax converts formatted markdown to clean plain text for SEO metadata", () => {
  assert.equal(
    stripRichTextSyntax(
      "Building **Spring Boot** & *Go* APIs with `MySQL` at [AidilDev](https://www.aidildev.space)."
    ),
    "Building Spring Boot & Go APIs with MySQL at AidilDev."
  );
});

test("buildPortfolioStructuredData builds valid WebSite and Person JSON-LD graph from portfolio data", () => {
  const graph = buildPortfolioStructuredData({
    header: {
      greeting: "Hello,",
      name: "Aidil",
      title: "Backend Software Engineer",
      description: "Building **Java** & `Spring Boot` microservices.",
      location: "Indonesia",
    },
    skills: [
      {
        category: "Backend",
        items: ["Java (Spring Boot)", "Go (Gin, Fiber)"],
        color: "",
        bgColor: "",
        icon: "faServer",
      },
    ],
    education: [],
    experience: [],
    projects: [],
  });

  assert.equal(graph["@context"], "https://schema.org");
  assert.equal(Array.isArray(graph["@graph"]), true);
  const website = graph["@graph"].find((item) => item["@type"] === "WebSite");
  const person = graph["@graph"].find((item) => item["@type"] === "Person");

  assert.ok(website);
  assert.ok(person);
  assert.equal(website.name, "AidilDev");
  assert.equal(person.name, "Aidil Fitra");
  assert.equal(person.alternateName, "AidilDev");
  assert.equal(person.jobTitle, "Backend Software Engineer");
  assert.equal(
    person.description,
    "Building Java & Spring Boot microservices."
  );
  assert.deepEqual(person.knowsAbout, ["Java (Spring Boot)", "Go (Gin, Fiber)"]);
  assert.ok(Array.isArray(person.sameAs) && person.sameAs.length >= 2);
});

test("serializeJsonLd escapes closing script characters safely", () => {
  const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
  assert.equal(out.includes("</script>"), false);
  assert.match(out, /\\u003c\/script>/);
  assert.ok(getSiteUrl().startsWith("https://"));
});
