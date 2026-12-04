"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Button, Input, Label, MonthPicker } from "dil-ui";
import {
  formatMonthIsoToLabel,
  parseLabelToMonthIso,
} from "@/lib/portfolio-extras";
import AccordionItem from "./AccordionItem";

import type { Education } from "@/lib/portfolio-types";

interface EditEducationProps {
  data: Education | Education[];
  onChange: (data: Education[]) => void;
}

export default function EditEducation({ data, onChange }: EditEducationProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const educationList: Education[] = Array.isArray(data) ? data : [data];

  const handleAddEducation = () => {
    const newEducation: Education = {
      university: "New University",
      degree: "Bachelor's Degree",
      gpa: "0.00/4.00",
      startDate: "Month Year",
      endDate: "Month Year",
      location: "Location",
    };
    onChange([...educationList, newEducation]);
  };

  const handleRemoveEducation = (index: number) => {
    onChange(educationList.filter((_, i) => i !== index));
  };

  const handleFieldChange = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const updated = [...educationList];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon
          icon={faEdit}
          className="text-[var(--dil-color-info-text)] text-xl"
        />
        <h2 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-info-text)]">
          Edit Education
        </h2>
      </div>

      <div className="space-y-4 mb-6">
        {educationList.map((edu, index) => (
          <AccordionItem
            key={index}
            isExpanded={expandedIndex === index}
            onToggle={() =>
              setExpandedIndex(expandedIndex === index ? null : index)
            }
            onDelete={() => handleRemoveEducation(index)}
            borderColor="border-l-[var(--dil-color-info)]"
            header={
              <span className="font-bold text-[var(--dil-color-info-text)]">
                {edu.university}
              </span>
            }
            subtitle={edu.degree}
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <Label
                  htmlFor={`edu-university-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-primary-text)]"
                >
                  University / Institution
                </Label>
                <Input
                  id={`edu-university-${index}`}
                  type="text"
                  value={edu.university}
                  onChange={(e) =>
                    handleFieldChange(index, "university", e.target.value)
                  }
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>

              <div className="space-y-1">
                <Label
                  htmlFor={`edu-degree-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-info-text)]"
                >
                  Degree / Program
                </Label>
                <Input
                  id={`edu-degree-${index}`}
                  type="text"
                  value={edu.degree}
                  onChange={(e) =>
                    handleFieldChange(index, "degree", e.target.value)
                  }
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>

              <div className="space-y-1">
                <Label
                  htmlFor={`edu-gpa-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-secondary-text)]"
                >
                  GPA / Score
                </Label>
                <Input
                  id={`edu-gpa-${index}`}
                  type="text"
                  value={edu.gpa}
                  onChange={(e) =>
                    handleFieldChange(index, "gpa", e.target.value)
                  }
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  placeholder="3.60/4.00"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label
                    htmlFor={`edu-start-${index}`}
                    className="text-xs font-bold text-[var(--dil-color-primary-text)]"
                  >
                    Start Date
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id={`edu-start-${index}`}
                      type="text"
                      value={edu.startDate}
                      onChange={(e) =>
                        handleFieldChange(index, "startDate", e.target.value)
                      }
                      className="h-9 text-sm bg-[var(--dil-color-surface)]"
                      placeholder="August 2019"
                    />
                    <div className="w-36 shrink-0">
                      <MonthPicker
                        aria-label={`Pick start month for education ${index + 1}`}
                        value={parseLabelToMonthIso(edu.startDate)}
                        onChange={(e) => {
                          const label = formatMonthIsoToLabel(e.target.value);
                          if (label) handleFieldChange(index, "startDate", label);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <Label
                    htmlFor={`edu-end-${index}`}
                    className="text-xs font-bold text-[var(--dil-color-primary-text)]"
                  >
                    End Date
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id={`edu-end-${index}`}
                      type="text"
                      value={edu.endDate}
                      onChange={(e) =>
                        handleFieldChange(index, "endDate", e.target.value)
                      }
                      className="h-9 text-sm bg-[var(--dil-color-surface)]"
                      placeholder="August 2024"
                    />
                    <div className="w-36 shrink-0">
                      <MonthPicker
                        aria-label={`Pick end month for education ${index + 1}`}
                        value={parseLabelToMonthIso(edu.endDate)}
                        onChange={(e) => {
                          const label = formatMonthIsoToLabel(e.target.value);
                          if (label) handleFieldChange(index, "endDate", label);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <Label
                  htmlFor={`edu-location-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-danger-text)]"
                >
                  Location
                </Label>
                <Input
                  id={`edu-location-${index}`}
                  type="text"
                  value={edu.location}
                  onChange={(e) =>
                    handleFieldChange(index, "location", e.target.value)
                  }
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>
            </div>
          </AccordionItem>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={handleAddEducation}
        className="w-full border-2 border-dashed font-bold"
      >
        <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
        Add Education
      </Button>
    </div>
  );
}
