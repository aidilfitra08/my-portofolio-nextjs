"use client";

import { useMemo, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowUpRightFromSquare,
  faFolder,
  faLaptopCode,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Alert, Badge, Button, Card, MediaCarousel, MultiSelect } from "dil-ui";
import Image from "next/image";

import {
  usePortfolioAppearance,
  usePortfolioLocale,
} from "@/components/providers/PortfolioThemeProvider";
import SafeRichText from "@/components/shared/SafeRichText";
import {
  extractUniqueTechTags,
  filterProjectsByTech,
} from "@/lib/portfolio-extras";
import type { Project } from "@/lib/portfolio-types";

interface ProjectsProps {
  projects: Project[];
}

function isExternalUrl(url?: string): boolean {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

function ProjectCard({
  project,
  index,
  isRetro,
}: {
  project: Project;
  index: number;
  isRetro: boolean;
}) {
  const displayImages =
    project.images && project.images.length > 0
      ? project.images
      : project.image
      ? [project.image]
      : [];

  const carouselItems = displayImages.map((src, imgIndex) => ({
    id: `${project.name}-img-${imgIndex}`,
    src,
    alt: `${project.name} screenshot ${imgIndex + 1} of ${displayImages.length}`,
  }));

  const techItems = project.tech
    ? project.tech
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  const hasGithub = isExternalUrl(project.github);
  const hasLive = isExternalUrl(project.live);
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <Card
      padding="none"
      className="group flex flex-col portfolio-card portfolio-card-interactive overflow-hidden hover:-translate-y-1"
    >
      <div className="p-6 flex flex-col flex-1">
        {/* Card top bar: index + verified links */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {isRetro ? (
              <>
                <div className="relative w-10 h-10 rounded-[var(--dil-radius-sm)] shrink-0 overflow-hidden flex items-center justify-center bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)]">
                  <FontAwesomeIcon
                    icon={faFolder}
                    className="text-[var(--dil-color-secondary-text)] text-base"
                  />
                </div>
                <span className="portfolio-mono text-[var(--dil-color-muted-text)] text-sm font-semibold">
                  project_{index + 1}
                </span>
              </>
            ) : (
              <span className="portfolio-mono text-xs font-bold tracking-widest text-[var(--dil-color-muted-text)] px-2.5 py-1 rounded-[var(--dil-radius-xs)] bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)]">
                {numberLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasGithub ? (
              <Button
                as="a"
                variant="ghost"
                size="sm"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub`}
                className="min-w-10 min-h-10 px-2 text-[var(--dil-color-muted-text)] hover:text-[var(--dil-color-primary-text)] border-transparent shadow-none"
              >
                <FontAwesomeIcon icon={faGithub} className="text-lg" />
              </Button>
            ) : null}
            {hasLive ? (
              <Button
                as="a"
                variant="ghost"
                size="sm"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} live demo`}
                className="min-w-10 min-h-10 px-2 text-[var(--dil-color-muted-text)] hover:text-[var(--dil-color-info-text)] border-transparent shadow-none"
              >
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="text-base"
                />
              </Button>
            ) : null}
            {!hasGithub && !hasLive ? (
              <Badge
                variant="outline"
                className="whitespace-nowrap shrink-0 normal-case tracking-normal"
              >
                Private / NDA
              </Badge>
            ) : null}
          </div>
        </div>

        {/* Project title */}
        <h3
          className={`portfolio-heading text-lg md:text-xl font-bold mb-3 transition-colors leading-snug ${
            isRetro
              ? "text-[var(--dil-color-info-text)] group-hover:text-[var(--dil-color-primary-text)]"
              : "text-[var(--dil-color-text)] group-hover:text-[var(--dil-color-primary-text)]"
          }`}
        >
          {isRetro ? (
            <>
              <span
                className="text-[var(--dil-color-danger-text)] portfolio-mono"
                aria-hidden="true"
              >
                [
              </span>
              {project.name}
              <span
                className="text-[var(--dil-color-danger-text)] portfolio-mono"
                aria-hidden="true"
              >
                ]
              </span>
            </>
          ) : (
            project.name
          )}
        </h3>

        {/* Project image carousel (dil-ui MediaCarousel primitive) */}
        {carouselItems.length > 0 && (
          <MediaCarousel
            items={carouselItems}
            label={`${project.name} screenshots`}
            previousLabel="Previous image"
            nextLabel="Next image"
            className="mb-4 rounded-[var(--dil-radius-sm)]"
            renderSlide={(item) => (
              <Image
                src={item.src}
                alt={item.alt}
                width={1000}
                height={1000}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:transition-none"
                loading="lazy"
              />
            )}
          />
        )}

        <div className="text-[var(--dil-color-text)] mb-5 leading-relaxed text-sm md:text-base flex-1">
          <SafeRichText content={project.description} />
        </div>

        {/* Tech stack */}
        <div className="pt-3.5 border-t border-[var(--dil-color-border)]">
          <div className="flex flex-col sm:flex-row sm:items-start gap-2">
            {isRetro ? (
              <span className="portfolio-mono text-[var(--dil-color-danger-text)] text-xs font-bold mt-1 shrink-0">
                TECH:
              </span>
            ) : null}
            <div className="flex flex-wrap gap-2 min-w-0">
              {techItems.map((tech, techIdx) => (
                <Badge
                  key={`${tech}-${techIdx}`}
                  variant="outline"
                  className="whitespace-nowrap max-w-full truncate normal-case tracking-normal"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function Projects({ projects }: ProjectsProps) {
  const { appearance } = usePortfolioAppearance();
  const { t } = usePortfolioLocale();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  const [selectedTech, setSelectedTech] = useState<string[]>([]);

  const techOptions = useMemo(
    () => extractUniqueTechTags(projects),
    [projects]
  );

  const visibleProjects = useMemo(
    () => filterProjectsByTech(projects, selectedTech),
    [projects, selectedTech]
  );

  const totalVisible = useMemo(
    () => projects.filter((project) => project.visible !== false).length,
    [projects]
  );

  return (
    <section
      className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="projects"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {isRetro ? (
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faLaptopCode}
                  className="text-2xl md:text-3xl text-[var(--dil-color-danger-text)]"
                />
                <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-danger-text)]">
                  Recent Projects
                </h2>
              </div>
            ) : (
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                  {isBrutalist ? "04 / SELECTED WORK" : t.projectsEyebrow}
                </p>
                <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                  {t.projectsHeading}
                </h2>
              </div>
            )}
          </div>

          {techOptions.length > 0 ? (
            <div className="w-full lg:max-w-md space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--dil-color-muted-text)]">
                  {t.projectsFilterLabel}
                </span>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="normal-case tracking-normal">
                    {visibleProjects.length} / {totalVisible} {t.projectsShownLabel}
                  </Badge>
                  {selectedTech.length > 0 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => setSelectedTech([])}
                    >
                      {t.projectsClearFilter}
                    </Button>
                  ) : null}
                </div>
              </div>
              <MultiSelect
                options={techOptions}
                value={selectedTech}
                searchable
                placeholder={t.projectsFilterPlaceholder}
                onChange={(event) => {
                  const raw = event.target.value;
                  setSelectedTech(
                    raw ? raw.split(",").map((s) => s.trim()).filter(Boolean) : []
                  );
                }}
              />
            </div>
          ) : null}
        </div>

        {visibleProjects.length === 0 ? (
          <Alert variant="info" title={t.projectsNoMatchTitle}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span>{t.projectsNoMatchBody}</span>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => setSelectedTech([])}
              >
                {t.projectsResetFilter}
              </Button>
            </div>
          </Alert>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={`${project.name}-${index}`}
                project={project}
                index={index}
                isRetro={isRetro}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
