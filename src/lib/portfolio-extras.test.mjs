import assert from "node:assert/strict";
import test from "node:test";

import {
  deriveFallbackMetrics,
  extractUniqueTechTags,
  filterProjectsByTech,
  formatMonthIsoToLabel,
  parseLabelToMonthIso,
} from "./portfolio-extras.ts";

test("extractUniqueTechTags extracts sorted unique technologies from visible projects", () => {
  const projects = [
    { name: "A", tech: "Go, PostgreSQL, Redis", description: "", github: "", live: "", image: "", visible: true },
    { name: "B", tech: "React, go, TypeScript", description: "", github: "", live: "", image: "", visible: true },
    { name: "Hidden", tech: "Rust", description: "", github: "", live: "", image: "", visible: false },
  ];

  assert.deepEqual(extractUniqueTechTags(projects), [
    "Go",
    "PostgreSQL",
    "React",
    "Redis",
    "TypeScript",
  ]);
});

test("filterProjectsByTech returns all visible projects when empty and matches selected tags case-insensitively", () => {
  const projects = [
    { name: "API", tech: "Go, PostgreSQL", description: "", github: "", live: "", image: "", visible: true },
    { name: "UI", tech: "React, TypeScript", description: "", github: "", live: "", image: "", visible: true },
    { name: "Hidden", tech: "Go", description: "", github: "", live: "", image: "", visible: false },
  ];

  assert.equal(filterProjectsByTech(projects, []).length, 2);
  assert.deepEqual(
    filterProjectsByTech(projects, ["go"]).map((p) => p.name),
    ["API"],
  );
  assert.deepEqual(
    filterProjectsByTech(projects, ["Go", "React"]).map((p) => p.name),
    ["API", "UI"],
  );
});

test("formatMonthIsoToLabel and parseLabelToMonthIso round-trip month strings safely", () => {
  assert.equal(formatMonthIsoToLabel("2026-03"), "Mar 2026");
  assert.equal(formatMonthIsoToLabel("2019-08"), "Aug 2019");
  assert.equal(formatMonthIsoToLabel("invalid"), "");

  assert.equal(parseLabelToMonthIso("Mar 2026"), "2026-03");
  assert.equal(parseLabelToMonthIso("August 2019"), "2019-08");
  assert.equal(parseLabelToMonthIso("Present"), "");
  assert.equal(parseLabelToMonthIso(""), "");
});

test("deriveFallbackMetrics computes factual counts from portfolio data", () => {
  const metrics = deriveFallbackMetrics({
    header: { greeting: "", name: "", title: "", description: "", location: "" },
    skills: [
      { category: "Backend", items: ["Java", "Go"], color: "", bgColor: "", icon: "" },
      { category: "Frontend", items: ["React", "Go"], color: "", bgColor: "", icon: "" },
    ],
    education: [],
    experience: [
      { title: "Eng", company: "Co", location: "ID", startDate: "Jan 2025", endDate: "Present", responsibilities: [] },
    ],
    projects: [
      { name: "P1", tech: "Go", description: "", github: "", live: "", image: "", visible: true },
      { name: "P2", tech: "React", description: "", github: "", live: "", image: "", visible: false },
    ],
  });

  assert.equal(metrics.length, 3);
  assert.equal(metrics[0].value, 1);
  assert.equal(metrics[1].value, 1);
  assert.equal(metrics[2].value, 3);
});
