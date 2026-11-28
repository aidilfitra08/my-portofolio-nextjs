"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Button, Input, Label } from "dil-ui";
import AccordionItem from "./AccordionItem";

import type { Education } from "@/lib/portfolio-types";

interface EditEducationProps {
  data: Education | Education[];
  onChange: (data: Education[]) => void;
}

export default function EditEducation({ data, onChange }: EditEducationProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  // Normalize data to always be an array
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
        <FontAwesomeIcon icon={faEdit} className="text-[#bd93f9] text-xl" />
        <h2 className="text-2xl font-bold text-[#7c3aed] dark:text-[#bd93f9]">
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
            borderColor="border-[#bd93f9]"
            header={
              <span className="font-bold text-[#0086a8] dark:text-[#00d9ff]">
                {edu.university}
              </span>
            }
            subtitle={edu.degree}
          >
            <div className="space-y-4">
              {/* University */}
              <div className="space-y-1">
                <Label
                  htmlFor={`edu-university-${index}`}
                  className="text-xs font-bold text-[#7c3aed] dark:text-[#bd93f9]"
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
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                />
              </div>

              {/* Degree */}
              <div className="space-y-1">
                <Label
                  htmlFor={`edu-degree-${index}`}
                  className="text-xs font-bold text-[#0086a8] dark:text-[#00d9ff]"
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
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
                />
              </div>

              {/* GPA */}
              <div className="space-y-1">
                <Label
                  htmlFor={`edu-gpa-${index}`}
                  className="text-xs font-bold text-[#b45309] dark:text-[#ffb000]"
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
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b]"
                  placeholder="3.60/4.00"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Start Date */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`edu-start-${index}`}
                    className="text-xs font-bold text-accent-green"
                  >
                    Start Date
                  </Label>
                  <Input
                    id={`edu-start-${index}`}
                    type="text"
                    value={edu.startDate}
                    onChange={(e) =>
                      handleFieldChange(index, "startDate", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b]"
                    placeholder="August 2019"
                  />
                </div>

                {/* End Date */}
                <div className="space-y-1">
                  <Label
                    htmlFor={`edu-end-${index}`}
                    className="text-xs font-bold text-accent-green"
                  >
                    End Date
                  </Label>
                  <Input
                    id={`edu-end-${index}`}
                    type="text"
                    value={edu.endDate}
                    onChange={(e) =>
                      handleFieldChange(index, "endDate", e.target.value)
                    }
                    className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b]"
                    placeholder="August 2024"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-1">
                <Label
                  htmlFor={`edu-location-${index}`}
                  className="text-xs font-bold text-[#dc2626] dark:text-[#ff6b6b]"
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
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono"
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
        className="w-full border-2 border-dashed border-[#bd93f9] text-[#7c3aed] dark:text-[#bd93f9] font-bold hover:bg-[#bd93f9]/15"
      >
        <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
        Add Education
      </Button>
    </div>
  );
}
