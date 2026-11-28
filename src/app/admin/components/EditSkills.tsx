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
  backend: "border-accent-green/50",
  frontend: "border-[#00d9ff]/50",
  database: "border-[#ffb000]/50",
  tools: "border-[#ff6b6b]/50",
  others: "border-[#bd93f9]/50",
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
        <FontAwesomeIcon icon={faEdit} className="text-[#00d9ff] text-xl" />
        <h2 className="text-2xl font-bold text-[#0086a8] dark:text-[#00d9ff]">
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
              "border-accent-green/50"
            }
            header={<span className="font-bold">{skillGroup.category}</span>}
            itemCount={skillGroup.items.length}
          >
            <div className="space-y-3">
              {skillGroup.items.map((item, itemIndex) => (
                <div
                  key={`${item}-${itemIndex}`}
                  className="flex items-center gap-2 group"
                >
                  <span className="text-[#ff6b6b] text-xs" aria-hidden="true">
                    ►
                  </span>
                  <span className="flex-1 text-sm text-[#2a2a2a] dark:text-[#c0c0c0]">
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
                    icon={<FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />}
                    className="text-[#ff6b6b] border-transparent shadow-none hover:bg-[#ff6b6b]/20 hover:text-[#ff6b6b]"
                  />
                </div>
              ))}

              <div className="pt-4 flex items-center gap-2 border-t border-black/10 dark:border-white/10">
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
                  className="h-9 text-sm bg-white dark:bg-[#1a1a1a] font-mono placeholder:text-[#6b6b6b] dark:placeholder:text-[#808080]"
                />
                <IconButton
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={`Add skill to ${skillGroup.category}`}
                  onClick={() => handleAddSkillItem(categoryIndex)}
                  icon={<FontAwesomeIcon icon={faPlus} className="w-4 h-4" />}
                  className="text-accent-green border-accent-green/50 hover:bg-accent-green/20 shrink-0"
                />
              </div>
            </div>
          </AccordionItem>
        ))}
      </div>
    </div>
  );
}
