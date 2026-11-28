"use client";

import {
  faCalendarDays,
  faGraduationCap,
  faTrophy,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Card } from "dil-ui";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

import type { Education } from "@/lib/portfolio-types";

interface EducationCardsProps {
  educationList: Education[];
}

export default function EducationCards({ educationList }: EducationCardsProps) {
  return (
    <section className="py-4 px-4" id="education">
      <PortfolioThemeProvider>
        <div className="w-full">
          {/* Section Title */}
          <div className="flex items-center gap-3 mb-6">
            <FontAwesomeIcon
              icon={faGraduationCap}
              className="text-2xl text-[#bd93f9]"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-[#bd93f9]">
              Education
            </h2>
          </div>

          {/* Education Cards */}
          <div className="space-y-6">
            {educationList.map((education, index) => (
              <Card
                key={`${education.university}-${education.degree}-${index}`}
                padding="none"
                className="vintage-card dark:bg-[#1a1a1a] rounded-lg p-6 border-0 border-l-4 border-l-[#bd93f9] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* University Name */}
                <h3 className="text-xl md:text-2xl font-bold text-[#00d9ff] mb-3 leading-snug">
                  <span className="text-[#ff6b6b] mr-2" aria-hidden="true">
                    [
                  </span>
                  <span>{education.university}</span>
                  <span className="text-[#ff6b6b] ml-2" aria-hidden="true">
                    ]
                  </span>
                </h3>

                {/* Degree & GPA */}
                <div className="flex items-start gap-2 mb-3">
                  <FontAwesomeIcon
                    icon={faTrophy}
                    className="text-[#ffb000] mt-1 shrink-0"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 min-w-0">
                    <p className="text-base md:text-lg text-[#2a2a2a] dark:text-accent-green font-semibold">
                      {education.degree}
                    </p>
                    {education.gpa ? (
                      <Badge
                        variant="secondary"
                        className="whitespace-nowrap shrink-0"
                      >
                        {`GPA: ${education.gpa}`}
                      </Badge>
                    ) : null}
                  </div>
                </div>

                {/* Date & Location */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm md:text-base text-[#2a2a2a] dark:text-[#a0a0a0]">
                  <span className="inline-flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faCalendarDays}
                      className="text-[#ff6b6b] shrink-0"
                    />
                    <span>
                      {education.startDate} - {education.endDate}
                    </span>
                  </span>
                  {education.location ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="text-accent-green" aria-hidden="true">
                        ●
                      </span>
                      <span>{education.location}</span>
                    </span>
                  ) : null}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </PortfolioThemeProvider>
    </section>
  );
}
