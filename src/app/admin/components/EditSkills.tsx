"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { IconButton, Input } from "dil-ui";
import AccordionItem from "./AccordionItem";

import type { Skill } from "@/lib/portfolio-types";

interface EditSkillsProps {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

const skillGroupBorderMap: Record<string, string> = {
  backend: "border-l-[var(--dil-color-primary)]",
  frontend: "border-l-[var(--dil-color-info)]",
  database: "border-l-[var(--dil-color-secondary)]",
  tools: "border-l-[var(--dil-color-danger)]",
  others: "border-l-[var(--dil-color-success)]",
};

export default function EditSkills({ data, onChange }: EditSkillsProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [draftByCategory, setDraftByCategory] = useState<
    Record<number, string>
  >({});

  const handleAddSkillItem = (categoryIndex: number) => {
    const raw = draftByCategory[categoryIndex] ?? "";
    const trimmed = raw.trim();
    if (!trimmed) return;
    const updated = [...data];
    if (!updated[categoryIndex].items.includes(trimmed)) {
      updated[categoryIndex] = {
        ...updated[categoryIndex],
        items: [...updated[categoryIndex].items, trimmed],
      };
      onChange(updated);
    }
    setDraftByCategory((prev) => ({ ...prev, [categoryIndex]: "" }));
  };

  const handleRemoveSkillItem = (categoryIndex: number, itemIndex: number) => {
    const updated = [...data];
    updated[categoryIndex] = {
      ...updated[categoryIndex],
      items: updated[categoryIndex].items.filter(
        (_, index) => index !== itemIndex
      ),
    };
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
          Edit Skills
        </h2>
      </div>

      <div className="space-y-4">
        {data.map((skillGroup, categoryIndex) => (
          <AccordionItem
            key={`${skillGroup.category}-${categoryIndex}`}
            isExpanded={expandedIndex === categoryIndex}
            onToggle={() =>
              setExpandedIndex(
                expandedIndex === categoryIndex ? null : categoryIndex
              )
            }
            borderColor={
              skillGroupBorderMap[skillGroup.category.toLowerCase()] ??
              "border-l-[var(--dil-color-primary)]"
            }
            header={
              <span className="font-bold text-[var(--dil-color-text)]">
                {skillGroup.category}
              </span>
            }
            itemCount={skillGroup.items.length}
          >
            <div className="space-y-3">
              {skillGroup.items.map((item, itemIndex) => (
                <div
                  key={`${item}-${itemIndex}`}
                  className="flex items-center gap-2 group"
                >
                  <span
                    className="text-[var(--dil-color-danger-text)] text-xs"
                    aria-hidden="true"
                  >
                    ►
                  </span>
                  <span className="flex-1 text-sm text-[var(--dil-color-text)]">
                    {item}
                  </span>
                  <IconButton
                    type="button"
                    variant="ghost"
                    size="xs"
                    aria-label={`Remove ${item}`}
                    onClick={() =>
                      handleRemoveSkillItem(categoryIndex, itemIndex)
                    }
                    icon={
                      <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                    }
                    className="text-[var(--dil-color-danger-text)] border-transparent shadow-none"
                  />
                </div>
              ))}

              <div className="pt-4 flex items-center gap-2 border-t border-[var(--dil-color-border)]">
                <Input
                  type="text"
                  aria-label={`Add new skill to ${skillGroup.category}`}
                  placeholder="Add new skill..."
                  value={draftByCategory[categoryIndex] ?? ""}
                  onChange={(e) =>
                    setDraftByCategory((prev) => ({
                      ...prev,
                      [categoryIndex]: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSkillItem(categoryIndex);
                    }
                  }}
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
                <IconButton
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={`Add skill to ${skillGroup.category}`}
                  onClick={() => handleAddSkillItem(categoryIndex)}
                  icon={<FontAwesomeIcon icon={faPlus} className="w-4 h-4" />}
                  className="shrink-0"
                />
              </div>
            </div>
          </AccordionItem>
        ))}
      </div>
    </div>
  );
}
