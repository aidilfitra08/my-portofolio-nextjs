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
import { Badge, Card, Marquee } from "dil-ui";

import {
  usePortfolioAppearance,
  usePortfolioLocale,
} from "@/components/providers/PortfolioThemeProvider";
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
  const { appearance } = usePortfolioAppearance();
  const { t } = usePortfolioLocale();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  const marqueeItems = Array.from(
    new Set(skills.flatMap((group) => group.items).filter(Boolean))
  );

  return (
    <section
      className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="skill"
    >
      <div className="max-w-6xl mx-auto">
        {/* Theme-authentic section header */}
        <div className="mb-8">
          {isRetro ? (
            <h2 className="portfolio-heading text-2xl md:text-3xl font-bold">
              <span className="text-[var(--dil-color-danger-text)] portfolio-mono">
                const
              </span>
              <span className="text-[var(--dil-color-text)]"> skills </span>
              <span className="text-[var(--dil-color-danger-text)] portfolio-mono">
                =
              </span>
              <span className="text-[var(--dil-color-text)]"> &#123;</span>
            </h2>
          ) : (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                {isBrutalist ? "01 / TECHNICAL STACK" : t.skillsEyebrow}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                {t.skillsHeading}
              </h2>
            </div>
          )}
        </div>

        {/* Subtle capability strip powered by dil-ui Marquee */}
        {marqueeItems.length > 0 ? (
          <div className="mb-6 rounded-[var(--dil-radius-md)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] py-3 overflow-hidden">
            <Marquee duration={28} pauseOnHover>
              {marqueeItems.map((item) => (
                <Badge
                  key={item}
                  variant="outline"
                  className="whitespace-nowrap shrink-0 normal-case tracking-normal"
                >
                  {item}
                </Badge>
              ))}
            </Marquee>
          </div>
        ) : null}

        {/* Skills grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5 ${
            isRetro ? "ml-0 md:ml-6" : ""
          }`}
        >
          {skills.map((skillGroup, index) => {
            const accentColor = isRetro
              ? getCategoryAccent(skillGroup.category, index)
              : "var(--dil-color-primary-text)";
            return (
              <Card
                key={`${skillGroup.category}-${index}`}
                padding="none"
                className="group flex flex-col portfolio-card portfolio-card-interactive p-5 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[var(--dil-color-border)]">
                  <div className="relative w-9 h-9 rounded-[var(--dil-radius-sm)] shrink-0 overflow-hidden flex items-center justify-center bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)]">
                    <FontAwesomeIcon
                      icon={iconMap[skillGroup.icon] || faCode}
                      className="text-base"
                      style={{ color: accentColor }}
                    />
                  </div>
                  <h3
                    className="portfolio-heading text-base font-bold"
                    style={{
                      color: isRetro ? accentColor : "var(--dil-color-text)",
                    }}
                  >
                    {skillGroup.category}
                  </h3>
                </div>

                <ul className="space-y-2 flex-1">
                  {skillGroup.items.map((skill, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[var(--dil-color-text)]"
                    >
                      {isRetro ? (
                        <span
                          className="text-[var(--dil-color-danger-text)] text-xs mt-1 shrink-0"
                          aria-hidden="true"
                        >
                          ►
                        </span>
                      ) : isBrutalist ? (
                        <span
                          className="w-1.5 h-1.5 mt-2 shrink-0 bg-[var(--dil-color-border)]"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="w-1.5 h-1.5 mt-2 rounded-full shrink-0 bg-[var(--dil-color-primary)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="leading-snug">{skill}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-[var(--dil-color-border)]">
                  <div className="flex justify-end">
                    <Badge
                      variant="outline"
                      className="whitespace-nowrap shrink-0 normal-case tracking-normal"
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

        {/* Closing brace (retroterminal only) */}
        {isRetro ? (
          <div className="mt-6">
            <span className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-text)]">
              &#125;
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
