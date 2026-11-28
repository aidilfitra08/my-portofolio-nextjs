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
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

import type { Skill } from "@/lib/portfolio-types";

const iconMap: Record<string, IconDefinition | undefined> = {
  faServer,
  faCode,
  faDatabase,
  faTools,
  faCubes,
};

interface SkillCardsProps {
  skills: Skill[];
}

export default function SkillCards({ skills }: SkillCardsProps) {
  return (
    <section className="py-8 md:py-12 px-4 scroll-mt-20" id="skill">
      <PortfolioThemeProvider>
        <div className="max-w-7xl mx-auto">
          {/* Section header with code-style syntax */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              <span className="text-[#ff6b6b]">const</span>
              <span className="text-[#2a2a2a] dark:text-[#e0e0e0]">
                {" "}
                skills{" "}
              </span>
              <span className="text-[#ff6b6b]">=</span>
              <span className="text-[#2a2a2a] dark:text-[#e0e0e0]"> &#123;</span>
            </h2>
          </div>

          {/* Skills grid - responsive and space-efficient */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 ml-0 md:ml-6">
            {skills.map((skillGroup, index) => (
              <Card
                key={`${skillGroup.category}-${index}`}
                padding="none"
                className="group flex flex-col vintage-card dark:bg-[#1a1a1a] rounded-lg p-5 border-2 border-[#2a2a2a]/20 dark:border-accent-green/20 hover:border-[#2a2a2a] dark:hover:border-accent-green/60 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                {/* Category header with icon */}
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#2a2a2a]/20 dark:border-[#404040]">
                  <div className="relative w-10 h-10 rounded-lg shrink-0 overflow-hidden flex items-center justify-center">
                    <span
                      className={`absolute inset-0 opacity-20 ${skillGroup.bgColor}`}
                      aria-hidden="true"
                    />
                    <FontAwesomeIcon
                      icon={iconMap[skillGroup.icon] || faCode}
                      className={`relative ${skillGroup.color} text-lg`}
                    />
                  </div>
                  <h3
                    className={`text-base md:text-lg font-bold ${skillGroup.color}`}
                  >
                    {skillGroup.category}
                  </h3>
                </div>

                {/* Skills list */}
                <div className="space-y-2 flex-1">
                  {skillGroup.items.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-start group/item hover:translate-x-1 transition-transform duration-200"
                    >
                      <span
                        className="text-[#ff6b6b] mr-3 text-xs mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        ►
                      </span>
                      <span className="text-sm md:text-base text-[#2a2a2a] dark:text-[#c0c0c0] group-hover/item:text-accent-green transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Skill count footer */}
                <div className="mt-4 pt-3 border-t border-[#2a2a2a]/20 dark:border-[#404040]">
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
            ))}
          </div>

          {/* Closing brace */}
          <div className="mt-6">
            <span className="text-2xl md:text-3xl font-bold text-[#2a2a2a] dark:text-[#e0e0e0]">
              &#125;
            </span>
          </div>
        </div>
      </PortfolioThemeProvider>
    </section>
  );
}
