"use client";

import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowUpRightFromSquare,
  faChevronLeft,
  faChevronRight,
  faFolder,
  faLaptopCode,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge, Button, Card, IconButton } from "dil-ui";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import SafeRichText from "@/components/shared/SafeRichText";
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

  const techItems = project.tech
    ? project.tech
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? displayImages.length - 1 : prev - 1
    );
  };

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (displayImages.length <= 1) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevImage();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }
  };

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

        {/* Project image carousel */}
        {displayImages.length > 0 && (
          <div
            className="mb-4 rounded-[var(--dil-radius-sm)] overflow-hidden border border-[var(--dil-color-border)] relative group/carousel"
            onKeyDown={handleCarouselKeyDown}
          >
            <Image
              src={displayImages[currentImageIndex]}
              alt={`${project.name} screenshot ${currentImageIndex + 1} of ${displayImages.length}`}
              width={1000}
              height={1000}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />

            {displayImages.length > 1 && (
              <>
                <IconButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={prevImage}
                  icon={
                    <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
                  }
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/75 text-white border-white/40 hover:bg-black opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 md:group-focus-within/carousel:opacity-100 transition-opacity duration-200"
                  aria-label="Previous image"
                />
                <IconButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={nextImage}
                  icon={
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="w-4 h-4"
                    />
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/75 text-white border-white/40 hover:bg-black opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 md:group-focus-within/carousel:opacity-100 transition-opacity duration-200"
                  aria-label="Next image"
                />

                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/50 px-2 py-1 rounded-full">
                  {displayImages.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === currentImageIndex
                          ? "bg-[var(--dil-color-primary)] w-4"
                          : "bg-white/60 w-2 hover:bg-white"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                      aria-current={
                        idx === currentImageIndex ? "true" : undefined
                      }
                    />
                  ))}
                </div>
              </>
            )}
          </div>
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
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  const visibleProjects = projects.filter(
    (project) => project.visible !== false
  );

  return (
    <section
      className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="projects"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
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
                {isBrutalist ? "04 / SELECTED WORK" : "Selected Work"}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                Recent Projects
              </h2>
            </div>
          )}
        </div>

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
      </div>
    </section>
  );
}
