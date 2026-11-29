"use client";

import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faCode,
  faCubes,
  faDatabase,
  faServer,
  faTools,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Card } from "dil-ui";

import type { Skill } from "@/lib/portfolio-types";

const iconMap: Record<string, IconDefinition | undefined> = {
  faServer,
  faCode,
  faDatabase,
  faTools,
  faCubes,
};

const CATEGORY_ACCENT_VAR: Record<string, string> = {
  backend: "var(--dil-color-primary-text)",
  frontend: "var(--dil-color-info-text)",
  database: "var(--dil-color-secondary-text)",
  tools: "var(--dil-color-danger-text)",
  others: "var(--dil-color-success-text)",
};

function getCategoryAccent(category: string, index: number): string {
  const byName = CATEGORY_ACCENT_VAR[category.toLowerCase()];
  if (byName) return byName;
  const fallbackOrder = [
    "var(--dil-color-primary-text)",
    "var(--dil-color-info-text)",
    "var(--dil-color-secondary-text)",
    "var(--dil-color-danger-text)",
    "var(--dil-color-success-text)",
  ];
  return fallbackOrder[index % fallbackOrder.length];
}

interface SkillCardsProps {
  skills: Skill[];
}

export default function SkillCards({ skills }: SkillCardsProps) {
  return (
    <section className="py-8 md:py-12 px-4 scroll-mt-20" id="skill">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="portfolio-heading text-2xl md:text-3xl font-bold mb-2">
            <span className="text-[var(--dil-color-danger-text)] portfolio-mono">
              const
            </span>
            <span className="text-[var(--dil-color-text)]"> skills </span>
            <span className="text-[var(--dil-color-danger-text)] portfolio-mono">
              =
            </span>
            <span className="text-[var(--dil-color-text)]"> &#123;</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 ml-0 md:ml-6">
          {skills.map((skillGroup, index) => {
            const accentColor = getCategoryAccent(skillGroup.category, index);
            return (
              <Card
                key={`${skillGroup.category}-${index}`}
                padding="none"
                className="group flex flex-col portfolio-card portfolio-card-interactive p-5 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[var(--dil-color-border)]">
                  <div className="relative w-10 h-10 rounded-lg shrink-0 overflow-hidden flex items-center justify-center">
                    <span
                      className="absolute inset-0 opacity-15"
                      style={{ backgroundColor: accentColor }}
                      aria-hidden="true"
                    />
                    <FontAwesomeIcon
                      icon={iconMap[skillGroup.icon] || faCode}
                      className="relative text-lg"
                      style={{ color: accentColor }}
                    />
                  </div>
                  <h3
                    className="portfolio-heading text-base md:text-lg font-bold"
                    style={{ color: accentColor }}
                  >
                    {skillGroup.category}
                  </h3>
                </div>

                <div className="space-y-2 flex-1">
                  {skillGroup.items.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-start group/item hover:translate-x-1 transition-transform duration-200"
                    >
                      <span
                        className="text-[var(--dil-color-danger-text)] mr-3 text-xs mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        ►
                      </span>
                      <span className="text-sm md:text-base text-[var(--dil-color-text)] group-hover/item:text-[var(--dil-color-primary-text)] transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--dil-color-border)]">
                  <div className="flex justify-end">
                    <Badge
                      variant="outline"
                      className="whitespace-nowrap shrink-0"
                    >
                      {`${skillGroup.items.length} skill${
                        skillGroup.items.length === 1 ? "" : "s"
                      }`}
                    </Badge>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-6">
          <span className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-text)]">
            &#125;
          </span>
        </div>
      </div>
    </section>
  );
}
