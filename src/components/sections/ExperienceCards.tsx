"use client";

import {
  faBriefcase,
  faBuilding,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Card, Timeline, TimelineItem } from "dil-ui";

import {
  usePortfolioAppearance,
  usePortfolioLocale,
} from "@/components/providers/PortfolioThemeProvider";
import SafeRichText from "@/components/shared/SafeRichText";
import type { Experience } from "@/lib/portfolio-types";

interface ExperienceCardsProps {
  experiences: Experience[];
}

export default function ExperienceCards({ experiences }: ExperienceCardsProps) {
  const { appearance } = usePortfolioAppearance();
  const { t } = usePortfolioLocale();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  return (
    <section
      className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="experience"
    >
      <div className="max-w-6xl mx-auto">
        {/* Theme-authentic section title */}
        <div className="mb-8">
          {isRetro ? (
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faBriefcase}
                className="text-2xl text-[var(--dil-color-secondary-text)]"
              />
              <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-secondary-text)]">
                Experience
              </h2>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                {isBrutalist ? "02 / CAREER TIMELINE" : t.experienceEyebrow}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                {t.experienceHeading}
              </h2>
            </div>
          )}
        </div>

        {/* Career Timeline powered by dil-ui Timeline + TimelineItem */}
        <Timeline variant="activity" connector className="space-y-5">
          {experiences.map((exp, index) => {
            const isCurrent = exp.endDate.trim().toLowerCase().includes("present");
            return (
              <TimelineItem
                key={`${exp.company}-${exp.title}-${index}`}
                status={isCurrent ? "active" : "completed"}
              >
                <Card
                  padding="none"
                  className={`portfolio-card portfolio-card-interactive p-6 hover:-translate-y-0.5 ${
                    isRetro
                      ? "border-l-4 border-l-[var(--dil-color-secondary)]"
                      : ""
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div className="space-y-1.5 min-w-0">
                      <h3
                        className={`portfolio-heading text-xl md:text-2xl font-bold leading-snug ${
                          isRetro
                            ? "text-[var(--dil-color-info-text)]"
                            : "text-[var(--dil-color-text)]"
                        }`}
                      >
                        {isRetro ? (
                          <span
                            className="text-[var(--dil-color-danger-text)] mr-2 portfolio-mono"
                            aria-hidden="true"
                          >
                            &gt;&gt;
                          </span>
                        ) : null}
                        <span>{exp.title}</span>
                      </h3>
                      <div className="flex items-center gap-2 text-sm md:text-base text-[var(--dil-color-muted-text)] font-medium">
                        <FontAwesomeIcon
                          icon={faBuilding}
                          className="text-[var(--dil-color-primary-text)] shrink-0 text-sm"
                        />
                        <span>
                          {exp.company} &middot; {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
                      {isCurrent ? (
                        <Badge variant="success" className="whitespace-nowrap shrink-0">
                          {t.experienceCurrent}
                        </Badge>
                      ) : null}
                      <Badge
                        variant="outline"
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 normal-case tracking-normal"
                      >
                        <FontAwesomeIcon
                          icon={faCalendarDays}
                          className="text-[var(--dil-color-secondary-text)] shrink-0"
                        />
                        <span>{`${exp.startDate} - ${exp.endDate}`}</span>
                      </Badge>
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-[var(--dil-color-border)] text-sm md:text-base text-[var(--dil-color-text)]">
                    {exp.responsibilities.map((responsibility, respIndex) => (
                      <li key={respIndex} className="flex items-start gap-3">
                        {isRetro ? (
                          <span
                            className="text-[var(--dil-color-danger-text)] font-bold mt-1 shrink-0 text-xs"
                            aria-hidden="true"
                          >
                            ►
                          </span>
                        ) : isBrutalist ? (
                          <span
                            className="w-1.5 h-1.5 mt-2.5 shrink-0 bg-[var(--dil-color-border)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            className="w-1.5 h-1.5 mt-2.5 rounded-full shrink-0 bg-[var(--dil-color-primary)]"
                            aria-hidden="true"
                          />
                        )}
                        <SafeRichText
                          content={responsibility}
                          inline
                          className="min-w-0 flex-1 leading-relaxed"
                        />
                      </li>
                    ))}
                  </ul>
                </Card>
              </TimelineItem>
            );
          })}
        </Timeline>
      </div>
    </section>
  );
}
