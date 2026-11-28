"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Button, IconButton, Input, Label } from "dil-ui";
import AccordionItem from "./AccordionItem";

import type { Experience } from "@/lib/portfolio-types";

interface EditExperienceProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export default function EditExperience({
  data,
  onChange,
}: EditExperienceProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [draftByExp, setDraftByExp] = useState<Record<number, string>>({});

  const handleAddExperience = () => {
    const newExperience: Experience = {
      title: "New Position",
      company: "Company Name",
      location: "Location",
      startDate: "Start Date",
      endDate: "End Date",
      responsibilities: [],
    };
    onChange([...data, newExperience]);
  };

  const handleRemoveExperience = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const handleFieldChange = (
    index: number,
    field: Exclude<keyof Experience, "responsibilities">,
    value: string
  ) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleAddResponsibility = (expIndex: number) => {
    const raw = draftByExp[expIndex] ?? "";
    const trimmed = raw.trim();
    if (!trimmed) return;
    const updated = [...data];
    if (!updated[expIndex].responsibilities.includes(trimmed)) {
      updated[expIndex] = {
        ...updated[expIndex],
        responsibilities: [...updated[expIndex].responsibilities, trimmed],
      };
      onChange(updated);
    }
    setDraftByExp((prev) => ({ ...prev, [expIndex]: "" }));
  };

  const handleRemoveResponsibility = (expIndex: number, respIndex: number) => {
    const updated = [...data];
    updated[expIndex] = {
      ...updated[expIndex],
      responsibilities: updated[expIndex].responsibilities.filter(
        (_, index) => index !== respIndex
      ),
    };
    onChange(updated);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon icon={faEdit} className="text-[#ffb000] text-xl" />
        <h2 className="text-2xl font-bold text-[#b45309] dark:text-[#ffb000]">
          Edit Experience
        </h2>
      </div>

      <div className="space-y-4 mb-6">
        {data.map((exp, index) => (
          <AccordionItem
            key={index}
            isExpanded={expandedIndex === index}
            onToggle={() =>
              setExpandedIndex(expandedIndex === index ? null : index)
            }
            onDelete={() => handleRemoveExperience(index)}
            borderColor="border-[#ffb000]"
            header={
              <span className="font-bold text-[#0086a8] dark:text-[#00d9ff]">
                {exp.title}
              </span>
            }
            subtitle={exp.company}
          >
            <div className="space-y-4">
              {/* Title */}
              <div className="space-y-1">
                <Label
                  htmlFor={`exp-title-${index}`}
                  className="text-xs font-bold text-[#0086a8] dark:text-[#00d9ff]"
                >
                  Job Title
                </Label>
                <Input
                  id={`exp-title-${index}`}
                  type="text"
                  value={exp.title}
                  onChange={(e) =>
                    handleFieldChange(index, "title", e.target.value)
                  }
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                />
              </div>

              {/* Company */}
              <div className="space-y-1">
                <Label
                  htmlFor={`exp-company-${index}`}
                  className="text-xs font-bold text-accent-green"
                >
                  Company
                </Label>
                <Input
                  id={`exp-company-${index}`}
                  type="text"
                  value={exp.company}
                  onChange={(e) =>
                    handleFieldChange(index, "company", e.target.value)
                  }
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Location */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`exp-location-${index}`}
                    className="text-xs font-bold text-[#dc2626] dark:text-[#ff6b6b]"
                  >
                    Location
                  </Label>
                  <Input
                    id={`exp-location-${index}`}
                    type="text"
                    value={exp.location}
                    onChange={(e) =>
                      handleFieldChange(index, "location", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                  />
                </div>

                {/* Start Date */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`exp-start-${index}`}
                    className="text-xs font-bold text-[#b45309] dark:text-[#ffb000]"
                  >
                    Start Date
                  </Label>
                  <Input
                    id={`exp-start-${index}`}
                    type="text"
                    value={exp.startDate}
                    onChange={(e) =>
                      handleFieldChange(index, "startDate", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                  />
                </div>

                {/* End Date */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`exp-end-${index}`}
                    className="text-xs font-bold text-[#b45309] dark:text-[#ffb000]"
                  >
                    End Date
                  </Label>
                  <Input
                    id={`exp-end-${index}`}
                    type="text"
                    value={exp.endDate}
                    onChange={(e) =>
                      handleFieldChange(index, "endDate", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                  />
                </div>
              </div>

              {/* Responsibilities */}
              <div className="border-t border-black/10 dark:border-white/10 pt-3">
                <Label
                  htmlFor={`exp-resp-input-${index}`}
                  className="text-xs font-bold text-accent-green mb-2"
                >
                  Responsibilities
                </Label>
                <div className="space-y-2 mb-3">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <div
                      key={respIndex}
                      className="flex items-start gap-2 group"
                    >
                      <span
                        className="text-[#ff6b6b] text-xs mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        ►
                      </span>
                      <span className="flex-1 text-xs text-[#2a2a2a] dark:text-[#c0c0c0] wrap-break-word">
                        {resp}
                      </span>
                      <IconButton
                        type="button"
                        variant="ghost"
                        size="xs"
                        aria-label={`Remove responsibility ${respIndex + 1}`}
                        onClick={() =>
                          handleRemoveResponsibility(index, respIndex)
                        }
                        icon={
                          <FontAwesomeIcon icon={faTrash} className="w-3 h-3" />
                        }
                        className="text-[#ff6b6b] border-transparent shadow-none hover:bg-[#ff6b6b]/20 hover:text-[#ff6b6b] shrink-0"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Input
                    id={`exp-resp-input-${index}`}
                    type="text"
                    placeholder="Add responsibility..."
                    value={draftByExp[index] ?? ""}
                    onChange={(e) =>
                      setDraftByExp((prev) => ({
                        ...prev,
                        [index]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddResponsibility(index);
                      }
                    }}
                    className="h-9 text-xs bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b] dark:placeholder:text-[#808080]"
                  />
                  <IconButton
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label="Add responsibility"
                    onClick={() => handleAddResponsibility(index)}
                    icon={<FontAwesomeIcon icon={faPlus} className="w-4 h-4" />}
                    className="text-accent-green border-accent-green/50 hover:bg-accent-green/20 shrink-0"
                  />
                </div>
              </div>
            </div>
          </AccordionItem>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={handleAddExperience}
        className="w-full border-2 border-dashed border-[#ffb000] text-[#b45309] dark:text-[#ffb000] font-bold hover:bg-[#ffb000]/15"
      >
        <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
        Add Experience
      </Button>
    </div>
  );
}
