"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faEdit,
  faPen,
  faPlus,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Button, IconButton, Input, Label, MonthPicker } from "dil-ui";
import SafeRichText from "@/components/shared/SafeRichText";
import {
  formatMonthIsoToLabel,
  parseLabelToMonthIso,
} from "@/lib/portfolio-extras";
import AccordionItem from "./AccordionItem";
import FormattedTextEditor from "./FormattedTextEditor";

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
  const [editingResp, setEditingResp] = useState<{
    expIndex: number;
    respIndex: number;
    value: string;
  } | null>(null);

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
    if (
      editingResp &&
      editingResp.expIndex === expIndex &&
      editingResp.respIndex === respIndex
    ) {
      setEditingResp(null);
    }
    onChange(updated);
  };

  const handleSaveEditedResponsibility = () => {
    if (!editingResp) return;
    const trimmed = editingResp.value.trim();
    if (!trimmed) return;
    const updated = [...data];
    const responsibilities = [...updated[editingResp.expIndex].responsibilities];
    responsibilities[editingResp.respIndex] = trimmed;
    updated[editingResp.expIndex] = {
      ...updated[editingResp.expIndex],
      responsibilities,
    };
    onChange(updated);
    setEditingResp(null);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FontAwesomeIcon
          icon={faEdit}
          className="text-[var(--dil-color-secondary-text)] text-xl"
        />
        <h2 className="portfolio-heading text-2xl font-bold text-[var(--dil-color-secondary-text)]">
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
            borderColor="border-l-[var(--dil-color-secondary)]"
            header={
              <span className="font-bold text-[var(--dil-color-info-text)]">
                {exp.title}
              </span>
            }
            subtitle={exp.company}
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <Label
                  htmlFor={`exp-title-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-info-text)]"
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
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>

              <div className="space-y-1">
                <Label
                  htmlFor={`exp-company-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-primary-text)]"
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
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label
                    htmlFor={`exp-location-${index}`}
                    className="text-xs font-bold text-[var(--dil-color-danger-text)]"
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
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>

                <div className="space-y-1">
                  <Label
                    htmlFor={`exp-start-${index}`}
                    className="text-xs font-bold text-[var(--dil-color-secondary-text)]"
                  >
                    Start Date
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id={`exp-start-${index}`}
                      type="text"
                      value={exp.startDate}
                      onChange={(e) =>
                        handleFieldChange(index, "startDate", e.target.value)
                      }
                      className="h-9 text-sm bg-[var(--dil-color-surface)]"
                    />
                    <div className="w-36 shrink-0">
                      <MonthPicker
                        aria-label={`Pick start month for experience ${index + 1}`}
                        value={parseLabelToMonthIso(exp.startDate)}
                        onChange={(e) => {
                          const label = formatMonthIsoToLabel(e.target.value);
                          if (label) handleFieldChange(index, "startDate", label);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Label
                      htmlFor={`exp-end-${index}`}
                      className="text-xs font-bold text-[var(--dil-color-secondary-text)]"
                    >
                      End Date
                    </Label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => handleFieldChange(index, "endDate", "Present")}
                    >
                      Set Present
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      id={`exp-end-${index}`}
                      type="text"
                      value={exp.endDate}
                      onChange={(e) =>
                        handleFieldChange(index, "endDate", e.target.value)
                      }
                      className="h-9 text-sm bg-[var(--dil-color-surface)]"
                    />
                    <div className="w-36 shrink-0">
                      <MonthPicker
                        aria-label={`Pick end month for experience ${index + 1}`}
                        value={parseLabelToMonthIso(exp.endDate)}
                        onChange={(e) => {
                          const label = formatMonthIsoToLabel(e.target.value);
                          if (label) handleFieldChange(index, "endDate", label);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--dil-color-border)] pt-3 space-y-3">
                <Label
                  htmlFor={`exp-resp-input-${index}`}
                  className="text-xs font-bold text-[var(--dil-color-primary-text)]"
                >
                  Responsibilities
                </Label>
                <div className="space-y-2">
                  {exp.responsibilities.map((resp, respIndex) => {
                    const isEditingThis =
                      editingResp?.expIndex === index &&
                      editingResp?.respIndex === respIndex;

                    if (isEditingThis) {
                      return (
                        <div
                          key={respIndex}
                          className="p-3 rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] space-y-2"
                        >
                          <FormattedTextEditor
                            id={`exp-resp-edit-${index}-${respIndex}`}
                            ariaLabel={`Edit responsibility ${respIndex + 1}`}
                            value={editingResp.value}
                            onChange={(nextVal) =>
                              setEditingResp({ ...editingResp, value: nextVal })
                            }
                            rows={2}
                            allowLists={false}
                            inlinePreview
                          />
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              variant="primary"
                              size="xs"
                              onClick={handleSaveEditedResponsibility}
                            >
                              <FontAwesomeIcon
                                icon={faCheck}
                                className="w-3 h-3"
                              />
                              <span>Apply</span>
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="xs"
                              onClick={() => setEditingResp(null)}
                            >
                              <FontAwesomeIcon
                                icon={faXmark}
                                className="w-3 h-3"
                              />
                              <span>Cancel</span>
                            </Button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={respIndex}
                        className="flex items-start gap-2 group"
                      >
                        <span
                          className="text-[var(--dil-color-danger-text)] text-xs mt-1 shrink-0"
                          aria-hidden="true"
                        >
                          ►
                        </span>
                        <div className="flex-1 text-xs text-[var(--dil-color-text)] wrap-break-word leading-relaxed">
                          <SafeRichText content={resp} inline />
                        </div>
                        <IconButton
                          type="button"
                          variant="ghost"
                          size="xs"
                          aria-label={`Edit responsibility ${respIndex + 1}`}
                          onClick={() =>
                            setEditingResp({
                              expIndex: index,
                              respIndex,
                              value: resp,
                            })
                          }
                          icon={
                            <FontAwesomeIcon icon={faPen} className="w-3 h-3" />
                          }
                          className="text-[var(--dil-color-info-text)] border-transparent shadow-none shrink-0"
                        />
                        <IconButton
                          type="button"
                          variant="ghost"
                          size="xs"
                          aria-label={`Remove responsibility ${respIndex + 1}`}
                          onClick={() =>
                            handleRemoveResponsibility(index, respIndex)
                          }
                          icon={
                            <FontAwesomeIcon
                              icon={faTrash}
                              className="w-3 h-3"
                            />
                          }
                          className="text-[var(--dil-color-danger-text)] border-transparent shadow-none shrink-0"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-2">
                  <FormattedTextEditor
                    id={`exp-resp-input-${index}`}
                    value={draftByExp[index] ?? ""}
                    onChange={(nextVal) =>
                      setDraftByExp((prev) => ({
                        ...prev,
                        [index]: nextVal,
                      }))
                    }
                    rows={2}
                    allowLists={false}
                    inlinePreview
                    placeholder="Add responsibility with optional **bold**, *italic*, `code`, or [link](https://...)..."
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddResponsibility(index)}
                    disabled={!(draftByExp[index] ?? "").trim()}
                  >
                    <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                    <span>Add Responsibility</span>
                  </Button>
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
        className="w-full border-2 border-dashed font-bold"
      >
        <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
        Add Experience
      </Button>
    </div>
  );
}
