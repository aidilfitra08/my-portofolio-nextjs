import type { PortfolioData, PortfolioMetric, Project } from "./portfolio-types";

const MONTH_SHORT_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTH_NAME_LOOKUP: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

export function extractUniqueTechTags(projects: readonly Project[]): string[] {
  const byLower = new Map<string, string>();
  for (const project of projects) {
    if (project.visible === false || !project.tech) continue;
    for (const raw of project.tech.split(",")) {
      const cleaned = raw.trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!byLower.has(key)) {
        byLower.set(key, cleaned);
      }
    }
  }
  return Array.from(byLower.values()).sort((a, b) => a.localeCompare(b));
}

export function filterProjectsByTech(
  projects: readonly Project[],
  selectedTags: readonly string[],
): Project[] {
  const visible = projects.filter((project) => project.visible !== false);
  const normalizedSelected = selectedTags
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
  if (normalizedSelected.length === 0) {
    return visible;
  }

  return visible.filter((project) => {
    const projectTags = new Set(
      (project.tech || "")
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
    );
    return normalizedSelected.some((tag) => projectTags.has(tag));
  });
}

export function formatMonthIsoToLabel(ym: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(ym.trim());
  if (!match) return "";
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex > 11) return "";
  return `${MONTH_SHORT_NAMES[monthIndex]} ${year}`;
}

export function parseLabelToMonthIso(label: string): string {
  const trimmed = label.trim();
  if (!trimmed || trimmed.toLowerCase() === "present") return "";
  if (/^\d{4}-\d{2}$/.test(trimmed)) return trimmed;
  const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(trimmed);
  if (!match) return "";
  const monthNum = MONTH_NAME_LOOKUP[match[1].toLowerCase()];
  if (!monthNum) return "";
  return `${match[2]}-${String(monthNum).padStart(2, "0")}`;
}

export function deriveFallbackMetrics(data: PortfolioData): PortfolioMetric[] {
  const roleCount = data.experience?.length ?? 0;
  const visibleProjects = (data.projects ?? []).filter(
    (project) => project.visible !== false,
  ).length;
  const uniqueSkills = new Set(
    (data.skills ?? [])
      .flatMap((group) => group.items)
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  ).size;

  return [
    {
      label: "Engineering Roles",
      value: roleCount,
      note: "Backend, full-stack, and enterprise banking roles",
    },
    {
      label: "Shipped Projects",
      value: visibleProjects,
      suffix: "+",
      note: "Production web apps, APIs, and open-source packages",
    },
    {
      label: "Core Technologies",
      value: uniqueSkills,
      suffix: "+",
      note: "Languages, frameworks, databases, and observability tools",
    },
  ];
}
