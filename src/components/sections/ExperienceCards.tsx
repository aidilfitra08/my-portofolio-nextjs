"use client";

import {
  faBriefcase,
  faBuilding,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Card } from "dil-ui";

import SafeRichText from "@/components/shared/SafeRichText";
import type { Experience } from "@/lib/portfolio-types";

interface ExperienceCardsProps {
  experiences: Experience[];
}

export default function ExperienceCards({ experiences }: ExperienceCardsProps) {
  return (
    <section className="py-6 px-4 scroll-mt-20" id="experience">
      <div className="w-full">
        <div className="flex items-center gap-3 mb-6">
          <FontAwesomeIcon
            icon={faBriefcase}
            className="text-2xl text-[var(--dil-color-secondary-text)]"
          />
          <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-secondary-text)]">
            Experience
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card
              key={`${exp.company}-${exp.title}-${index}`}
              padding="none"
              className="portfolio-card portfolio-card-interactive p-6 border-l-4 border-l-[var(--dil-color-secondary)] hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                <h3 className="portfolio-heading text-xl md:text-2xl font-bold text-[var(--dil-color-info-text)] leading-snug">
                  <span
                    className="text-[var(--dil-color-danger-text)] mr-2 portfolio-mono"
                    aria-hidden="true"
                  >
                    &gt;&gt;
                  </span>
                  <span>{exp.title}</span>
                </h3>
                <Badge
                  variant="outline"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-center"
                >
                  <FontAwesomeIcon
                    icon={faCalendarDays}
                    className="text-[var(--dil-color-danger-text)] shrink-0"
                  />
                  <span>{`${exp.startDate} - ${exp.endDate}`}</span>
                </Badge>
              </div>

              <div className="flex items-start gap-2 mb-4 pb-4 border-b border-[var(--dil-color-border)]">
                <FontAwesomeIcon
                  icon={faBuilding}
                  className="text-[var(--dil-color-primary-text)] mt-1 shrink-0"
                />
                <span className="text-base md:text-lg font-semibold text-[var(--dil-color-text)]">
                  {exp.company} - {exp.location}
                </span>
              </div>

              <ul className="space-y-3 text-sm md:text-base text-[var(--dil-color-text)]">
                {exp.responsibilities.map((responsibility, respIndex) => (
                  <li
                    key={respIndex}
                    className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200"
                  >
                    <span
                      className="text-[var(--dil-color-danger-text)] font-bold mt-1 shrink-0"
                      aria-hidden="true"
                    >
                      ►
                    </span>
                    <SafeRichText
                      content={responsibility}
                      inline
                      className="min-w-0 flex-1"
                    />
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
