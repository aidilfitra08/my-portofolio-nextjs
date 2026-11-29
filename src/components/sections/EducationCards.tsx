"use client";

import {
  faCalendarDays,
  faGraduationCap,
  faLocationDot,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Card } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import type { Education } from "@/lib/portfolio-types";

interface EducationCardsProps {
  educationList: Education[];
}

export default function EducationCards({ educationList }: EducationCardsProps) {
  const { appearance } = usePortfolioAppearance();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  return (
    <section
      className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="education"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          {isRetro ? (
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faGraduationCap}
                className="text-2xl text-[var(--dil-color-info-text)]"
              />
              <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-info-text)]">
                Education
              </h2>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                {isBrutalist ? "03 / EDUCATION" : "Academic Background"}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                Education
              </h2>
            </div>
          )}
        </div>

        <div className="space-y-5">
          {educationList.map((education, index) => (
            <Card
              key={`${education.university}-${education.degree}-${index}`}
              padding="none"
              className={`portfolio-card portfolio-card-interactive p-6 hover:-translate-y-0.5 ${
                isRetro ? "border-l-4 border-l-[var(--dil-color-info)]" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="space-y-2.5 min-w-0">
                  <h3
                    className={`portfolio-heading text-xl md:text-2xl font-bold leading-snug ${
                      isRetro
                        ? "text-[var(--dil-color-info-text)]"
                        : "text-[var(--dil-color-text)]"
                    }`}
                  >
                    {isRetro ? (
                      <>
                        <span
                          className="text-[var(--dil-color-danger-text)] mr-2 portfolio-mono"
                          aria-hidden="true"
                        >
                          [
                        </span>
                        <span>{education.university}</span>
                        <span
                          className="text-[var(--dil-color-danger-text)] ml-2 portfolio-mono"
                          aria-hidden="true"
                        >
                          ]
                        </span>
                      </>
                    ) : (
                      education.university
                    )}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="inline-flex items-center gap-2 text-base md:text-lg text-[var(--dil-color-text)] font-semibold">
                      <FontAwesomeIcon
                        icon={faTrophy}
                        className="text-[var(--dil-color-secondary-text)] text-sm shrink-0"
                      />
                      <span>{education.degree}</span>
                    </span>
                    {education.gpa ? (
                      <Badge
                        variant="secondary"
                        className="whitespace-nowrap shrink-0 normal-case tracking-normal"
                      >
                        {`GPA: ${education.gpa}`}
                      </Badge>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1.5 text-sm text-[var(--dil-color-muted-text)] shrink-0">
                  <span className="inline-flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faCalendarDays}
                      className="text-[var(--dil-color-secondary-text)] shrink-0"
                    />
                    <span>
                      {education.startDate} - {education.endDate}
                    </span>
                  </span>
                  {education.location ? (
                    <span className="inline-flex items-center gap-2">
                      <FontAwesomeIcon
                        icon={faLocationDot}
                        className="text-[var(--dil-color-danger-text)] shrink-0"
                      />
                      <span>{education.location}</span>
                    </span>
                  ) : null}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
