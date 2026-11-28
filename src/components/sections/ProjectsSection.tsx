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
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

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
      className="group flex flex-col vintage-card dark:bg-[#1a1a1a] rounded-lg border-2 border-[#2a2a2a]/20 dark:border-accent-green/20 overflow-hidden hover:border-[#2a2a2a] dark:hover:border-accent-green/60 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
    >
      <div className="p-6 flex flex-col flex-1">
        {/* Header with folder icon and links */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-12 h-12 rounded-lg shrink-0 overflow-hidden flex items-center justify-center">
              <span
                className="absolute inset-0 bg-[#ffb000] opacity-20"
                aria-hidden="true"
              />
              <FontAwesomeIcon
                icon={faFolder}
                className="relative text-[#ffb000] text-xl"
              />
            </div>
            <span className="text-[#2a2a2a] dark:text-[#a0a0a0] text-sm font-semibold">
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
              className="min-w-9 min-h-9 px-2 text-[#2a2a2a] dark:text-[#a0a0a0] hover:text-accent-green dark:hover:text-accent-green border-transparent shadow-none"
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
              className="min-w-9 min-h-9 px-2 text-[#2a2a2a] dark:text-[#a0a0a0] hover:text-[#00d9ff] dark:hover:text-[#00d9ff] border-transparent shadow-none"
            >
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="text-xl"
              />
            </Button>
          </div>
        </div>

        {/* Project name */}
        <h3 className="text-lg md:text-xl font-bold mb-3 text-[#2a2a2a] dark:text-[#00d9ff] group-hover:text-accent-green dark:group-hover:text-accent-green transition-colors leading-snug">
          <span className="text-[#ff6b6b]" aria-hidden="true">
            [
          </span>
          {project.name}
          <span className="text-[#ff6b6b]" aria-hidden="true">
            ]
          </span>
        </h3>

        {/* Project image carousel */}
        {displayImages.length > 0 && (
          <div
            className="mb-4 rounded-lg overflow-hidden border-2 border-[#2a2a2a]/20 dark:border-[#404040] relative group/carousel"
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

                {/* Image indicators */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/50 px-2 py-1 rounded-full">
                  {displayImages.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === currentImageIndex
                          ? "bg-accent-green w-4"
                          : "bg-white/60 w-2 hover:bg-white"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                      aria-current={idx === currentImageIndex ? "true" : undefined}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <p className="text-[#2a2a2a] dark:text-[#c0c0c0] mb-4 leading-relaxed text-sm md:text-base flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="pt-3 border-t border-[#2a2a2a]/20 dark:border-[#404040]">
          <div className="flex flex-col sm:flex-row sm:items-start gap-2">
            <span className="text-[#ff6b6b] text-xs font-bold mt-1 shrink-0">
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
  // Filter only visible projects (default to true if not specified)
  const visibleProjects = projects.filter(
    (project) => project.visible !== false
  );

  return (
    <section className="py-8 md:py-12 px-4 scroll-mt-20" id="projects">
      <PortfolioThemeProvider>
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="flex items-center gap-3 mb-8">
            <FontAwesomeIcon
              icon={faLaptopCode}
              className="text-2xl md:text-3xl text-[#ff6b6b]"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-[#ff6b6b]">
              Recent Projects
            </h2>
          </div>

          {/* Projects Grid */}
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
      </PortfolioThemeProvider>
    </section>
  );
}
