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

import SafeRichText from "@/components/shared/SafeRichText";
import type { Project } from "@/lib/portfolio-types";

interface ProjectsProps {
  projects: Project[];
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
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

  const isExternalUrl = (url?: string) => Boolean(url && url !== "#");

  return (
    <Card
      padding="none"
      className="group flex flex-col portfolio-card portfolio-card-interactive overflow-hidden hover:-translate-y-1.5"
    >
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-12 h-12 rounded-lg shrink-0 overflow-hidden flex items-center justify-center">
              <span
                className="absolute inset-0 opacity-15"
                style={{ backgroundColor: "var(--dil-color-secondary-text)" }}
                aria-hidden="true"
              />
              <FontAwesomeIcon
                icon={faFolder}
                className="relative text-[var(--dil-color-secondary-text)] text-xl"
              />
            </div>
            <span className="portfolio-mono text-[var(--dil-color-muted-text)] text-sm font-semibold">
              project_{index + 1}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Button
              as="a"
              variant="ghost"
              size="sm"
              href={project.github}
              target={isExternalUrl(project.github) ? "_blank" : undefined}
              rel={
                isExternalUrl(project.github)
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={`View ${project.name} on GitHub`}
              className="min-w-9 min-h-9 px-2 text-[var(--dil-color-muted-text)] hover:text-[var(--dil-color-primary-text)] border-transparent shadow-none"
            >
              <FontAwesomeIcon icon={faGithub} className="text-xl" />
            </Button>
            <Button
              as="a"
              variant="ghost"
              size="sm"
              href={project.live}
              target={isExternalUrl(project.live) ? "_blank" : undefined}
              rel={
                isExternalUrl(project.live) ? "noopener noreferrer" : undefined
              }
              aria-label={`Open ${project.name} live demo`}
              className="min-w-9 min-h-9 px-2 text-[var(--dil-color-muted-text)] hover:text-[var(--dil-color-info-text)] border-transparent shadow-none"
            >
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="text-xl"
              />
            </Button>
          </div>
        </div>

        <h3 className="portfolio-heading text-lg md:text-xl font-bold mb-3 text-[var(--dil-color-info-text)] group-hover:text-[var(--dil-color-primary-text)] transition-colors leading-snug">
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
        </h3>

        {displayImages.length > 0 && (
          <div
            className="mb-4 rounded-lg overflow-hidden border border-[var(--dil-color-border)] relative group/carousel"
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

        <div className="text-[var(--dil-color-text)] mb-4 leading-relaxed text-sm md:text-base flex-1">
          <SafeRichText content={project.description} />
        </div>

        <div className="pt-3 border-t border-[var(--dil-color-border)]">
          <div className="flex flex-col sm:flex-row sm:items-start gap-2">
            <span className="portfolio-mono text-[var(--dil-color-danger-text)] text-xs font-bold mt-1 shrink-0">
              TECH:
            </span>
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
  const visibleProjects = projects.filter(
    (project) => project.visible !== false
  );

  return (
    <section className="py-8 md:py-12 px-4 scroll-mt-20" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <FontAwesomeIcon
            icon={faLaptopCode}
            className="text-2xl md:text-3xl text-[var(--dil-color-danger-text)]"
          />
          <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-danger-text)]">
            Recent Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={`${project.name}-${index}`}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
