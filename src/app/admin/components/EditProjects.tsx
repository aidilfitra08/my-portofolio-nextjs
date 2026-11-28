"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faEye,
  faEyeSlash,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import Image from "next/image";
import {
  Badge,
  Button,
  FileInput,
  IconButton,
  Input,
  Label,
  TextArea,
} from "dil-ui";
import AccordionItem from "./AccordionItem";

import type { Project } from "@/lib/portfolio-types";

interface EditProjectsProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export default function EditProjects({ data, onChange }: EditProjectsProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [uploading, setUploading] = useState<{ [key: number]: boolean }>({});

  const handleAddProject = () => {
    const newProject: Project = {
      name: "New Project",
      tech: "Technology Stack",
      description: "Project description",
      github: "#",
      live: "#",
      image: "",
      visible: true,
    };
    onChange([...data, newProject]);
  };

  const handleRemoveProject = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const handleToggleVisibility = (index: number) => {
    const updated = [...data];
    updated[index] = {
      ...updated[index],
      visible: !(updated[index].visible !== false),
    };
    onChange(updated);
  };

  const handleFieldChange = (
    index: number,
    field: Exclude<keyof Project, "images" | "visible">,
    value: string
  ) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };

    // If manually entering image path and it's not in images array, add it
    if (field === "image" && value) {
      const images = updated[index].images || [];
      if (!images.includes(value)) {
        updated[index].images = [value, ...images];
      }
    }

    onChange(updated);
  };

  const handleImageUpload = async (index: number, files: File[]) => {
    if (!files || files.length === 0) return;

    setUploading((prev) => ({ ...prev, [index]: true }));

    try {
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/admin/upload-image", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) throw new Error("Upload failed");

        const result = await response.json();
        return result.path as string;
      });

      const uploadedPaths = await Promise.all(uploadPromises);
      const updated = [...data];
      const currentImages = updated[index].images || [];
      updated[index] = {
        ...updated[index],
        images: [...currentImages, ...uploadedPaths],
        image: updated[index].image || uploadedPaths[0] || "",
      };

      onChange(updated);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image");
    } finally {
      setUploading((prev) => ({ ...prev, [index]: false }));
    }
  };

  const handleRemoveImage = async (
    projectIndex: number,
    imageIndex: number
  ) => {
    const updated = [...data];
    const images = [...(updated[projectIndex].images || [])];
    const removedImage = images[imageIndex];

    // Delete image from server if it's in /project folder
    if (removedImage?.startsWith("/project/")) {
      try {
        await fetch("/api/admin/delete-image", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ imagePath: removedImage }),
        });
      } catch (error) {
        console.error("Failed to delete image from server:", error);
      }
    }

    images.splice(imageIndex, 1);
    updated[projectIndex] = {
      ...updated[projectIndex],
      images,
      image:
        updated[projectIndex].image === removedImage
          ? images[0] || ""
          : updated[projectIndex].image,
    };

    onChange(updated);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon icon={faEdit} className="text-[#ff6b6b] text-xl" />
        <h2 className="text-2xl font-bold text-[#dc2626] dark:text-[#ff6b6b]">
          Edit Projects
        </h2>
      </div>

      <div className="space-y-4 mb-6">
        {data.map((project, index) => {
          const baseImages = project.images ? [...project.images] : [];
          const displayImages =
            project.image && !baseImages.includes(project.image)
              ? [project.image, ...baseImages]
              : baseImages;

          return (
            <AccordionItem
              key={index}
              isExpanded={expandedIndex === index}
              onToggle={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              onDelete={() => handleRemoveProject(index)}
              borderColor="border-[#ff6b6b]"
              header={
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-bold text-[#0086a8] dark:text-[#00d9ff]">
                    {project.name}
                  </span>
                  <Badge
                    variant={project.visible !== false ? "primary" : "outline"}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <FontAwesomeIcon
                      icon={project.visible !== false ? faEye : faEyeSlash}
                      className="w-3 h-3"
                    />
                    {project.visible !== false ? "Visible" : "Hidden"}
                  </Badge>
                </div>
              }
              subtitle={project.tech.split(",")[0]}
            >
              <div className="space-y-4">
                {/* Visibility Toggle */}
                <div className="pb-4 border-b border-black/10 dark:border-white/10">
                  <Button
                    type="button"
                    variant={project.visible !== false ? "outline" : "primary"}
                    size="md"
                    onClick={() => handleToggleVisibility(index)}
                    className="w-full font-bold"
                  >
                    <FontAwesomeIcon
                      icon={project.visible !== false ? faEyeSlash : faEye}
                      className="w-4 h-4"
                    />
                    {project.visible !== false
                      ? "Hide Project from Portfolio"
                      : "Show Project in Portfolio"}
                  </Button>
                </div>

                {/* Project Name */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`project-name-${index}`}
                    className="text-xs font-bold text-[#0086a8] dark:text-[#00d9ff]"
                  >
                    Project Name
                  </Label>
                  <Input
                    id={`project-name-${index}`}
                    type="text"
                    value={project.name}
                    onChange={(e) =>
                      handleFieldChange(index, "name", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                  />
                </div>

                {/* Tech Stack */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`project-tech-${index}`}
                    className="text-xs font-bold text-accent-green"
                  >
                    Technology Stack
                  </Label>
                  <Input
                    id={`project-tech-${index}`}
                    type="text"
                    value={project.tech}
                    onChange={(e) =>
                      handleFieldChange(index, "tech", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b]"
                    placeholder="React.js, Node.js, MongoDB"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`project-desc-${index}`}
                    className="text-xs font-bold text-[#b45309] dark:text-[#ffb000]"
                  >
                    Description
                  </Label>
                  <TextArea
                    id={`project-desc-${index}`}
                    value={project.description}
                    onChange={(e) =>
                      handleFieldChange(index, "description", e.target.value)
                    }
                    rows={3}
                    className="text-sm bg-white dark:bg-[#1a1a1a] font-mono resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* GitHub Link */}
                  <div className="space-y-1">
                    <Label
                      htmlFor={`project-github-${index}`}
                      className="text-xs font-bold text-[#dc2626] dark:text-[#ff6b6b]"
                    >
                      GitHub URL
                    </Label>
                    <Input
                      id={`project-github-${index}`}
                      type="text"
                      value={project.github}
                      onChange={(e) =>
                        handleFieldChange(index, "github", e.target.value)
                      }
                      className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                    />
                  </div>

                  {/* Live Demo Link */}
                  <div className="space-y-1">
                    <Label
                      htmlFor={`project-live-${index}`}
                      className="text-xs font-bold text-[#0086a8] dark:text-[#00d9ff]"
                    >
                      Live Demo URL
                    </Label>
                    <Input
                      id={`project-live-${index}`}
                      type="text"
                      value={project.live}
                      onChange={(e) =>
                        handleFieldChange(index, "live", e.target.value)
                      }
                      className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                    />
                  </div>
                </div>

                {/* Images */}
                <div className="space-y-3">
                  <Label
                    htmlFor={`image-upload-${index}`}
                    className="text-xs font-bold text-[#7c3aed] dark:text-[#bd93f9]"
                  >
                    Project Images
                  </Label>

                  <FileInput
                    id={`image-upload-${index}`}
                    accept="image/*"
                    multiple
                    showPreview={false}
                    disabled={Boolean(uploading[index])}
                    label={
                      uploading[index] ? "Uploading..." : "Upload Images"
                    }
                    helperText="Upload images to /public/project folder"
                    onFilesChange={(files) => {
                      void handleImageUpload(index, files);
                    }}
                    className="border-2 border-dashed border-[#bd93f9]/60 hover:border-[#bd93f9] bg-white dark:bg-[#1a1a1a] min-h-20 text-sm font-mono"
                  />

                  {/* Image Gallery */}
                  {displayImages.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {displayImages.map((img, imgIndex) => (
                        <div
                          key={`${img}-${imgIndex}`}
                          className="relative group border-2 border-[#bd93f9]/40 rounded overflow-hidden"
                        >
                          <Image
                            src={img}
                            alt={`${project.name} ${imgIndex + 1}`}
                            width={300}
                            height={200}
                            className="w-full h-32 object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23333' width='100' height='100'/%3E%3Ctext fill='%23666' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle'%3EError%3C/text%3E%3C/svg%3E";
                            }}
                          />
                          <IconButton
                            type="button"
                            variant="outline"
                            size="xs"
                            aria-label={`Remove image ${imgIndex + 1}`}
                            title="Remove image"
                            onClick={() => handleRemoveImage(index, imgIndex)}
                            icon={
                              <FontAwesomeIcon
                                icon={faTrash}
                                className="w-3 h-3"
                              />
                            }
                            className="absolute top-1 right-1 bg-[#ff6b6b] text-white border-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-200"
                          />
                          {project.image === img ? (
                            <Badge
                              variant="primary"
                              className="absolute bottom-1 left-1 px-1.5 py-0.5 text-[10px]"
                            >
                              Main
                            </Badge>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {/* Manual Image Path Input (fallback) */}
                  <div className="space-y-1">
                    <Label
                      htmlFor={`project-image-path-${index}`}
                      className="text-xs text-[#6b6b6b] dark:text-[#a0a0a0]"
                    >
                      Or enter image path manually:
                    </Label>
                    <Input
                      id={`project-image-path-${index}`}
                      type="text"
                      value={project.image}
                      onChange={(e) =>
                        handleFieldChange(index, "image", e.target.value)
                      }
                      className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b]"
                      placeholder="/project/image.png"
                    />
                  </div>
                </div>
              </div>
            </AccordionItem>
          );
        })}
      </div>

      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={handleAddProject}
        className="w-full border-2 border-dashed border-[#ff6b6b] text-[#dc2626] dark:text-[#ff6b6b] font-bold hover:bg-[#ff6b6b]/15"
      >
        <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
        Add Project
      </Button>
    </div>
  );
}
