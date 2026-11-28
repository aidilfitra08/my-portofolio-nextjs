"use client";

import {
  faBriefcase,
  faBuilding,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Card } from "dil-ui";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

import type { Experience } from "@/lib/portfolio-types";

interface ExperienceCardsProps {
  experiences: Experience[];
}

export default function ExperienceCards({ experiences }: ExperienceCardsProps) {
  return (
    <section className="py-6 px-4" id="experience">
      <PortfolioThemeProvider>
        <div className="w-full">
          {/* Section Title */}
          <div className="flex items-center gap-3 mb-6">
            <FontAwesomeIcon
              icon={faBriefcase}
              className="text-2xl text-[#ffb000]"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-[#ffb000]">
              Experience
            </h2>
          </div>

          {/* Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card
                key={`${exp.company}-${exp.title}-${index}`}
                padding="none"
                className="vintage-card dark:bg-[#1a1a1a] rounded-lg p-6 border-0 border-l-4 border-l-[#ffb000] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Header with title and date */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-[#00d9ff] leading-snug">
                    <span className="text-[#ff6b6b] mr-2" aria-hidden="true">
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
                      className="text-[#ff6b6b] shrink-0"
                    />
                    <span>{`${exp.startDate} - ${exp.endDate}`}</span>
                  </Badge>
                </div>

                {/* Company */}
                <div className="flex items-start gap-2 mb-4 pb-4 border-b border-[#2a2a2a] dark:border-[#404040] border-opacity-20">
                  <FontAwesomeIcon
                    icon={faBuilding}
                    className="text-accent-green mt-1 shrink-0"
                  />
                  <span className="text-base md:text-lg font-semibold text-[#2a2a2a] dark:text-accent-green">
                    {exp.company} - {exp.location}
                  </span>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-3 text-sm md:text-base text-[#2a2a2a] dark:text-[#c0c0c0]">
                  {exp.responsibilities.map((responsibility, respIndex) => (
                    <li
                      key={respIndex}
                      className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-200"
                    >
                      <span
                        className="text-[#ff6b6b] font-bold mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        ►
                      </span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </PortfolioThemeProvider>
    </section>
  );
}
