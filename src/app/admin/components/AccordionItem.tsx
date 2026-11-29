"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem as DilAccordionItem,
  AccordionTrigger,
  Badge,
  IconButton,
} from "dil-ui";
import type { ReactNode } from "react";

interface AccordionItemProps {
  isExpanded: boolean;
  onToggle: () => void;
  onDelete?: () => void;
  borderColor: string;
  hoverBgColor?: string;
  header: ReactNode;
  subtitle?: string;
  children: ReactNode;
  showChevron?: boolean;
  itemCount?: number;
}

export default function AccordionItem({
  isExpanded,
  onToggle,
  onDelete,
  borderColor,
  hoverBgColor = "hover:bg-black/5 dark:hover:bg-white/5",
  header,
  subtitle,
  children,
  itemCount,
}: AccordionItemProps) {
  return (
    <div
      className={`border border-[var(--dil-color-border)] border-l-4 ${borderColor} rounded-r-lg overflow-hidden bg-[var(--dil-color-surface-subtle)]`}
    >
      <Accordion
        type="single"
        collapsible
        value={isExpanded ? "item" : ""}
        onValueChange={(nextValue) => {
          if ((nextValue === "item") !== isExpanded) {
            onToggle();
          }
        }}
      >
        <DilAccordionItem value="item" className="border-b-0">
          <div
            className={`flex items-center justify-between gap-2 ${hoverBgColor} transition-colors duration-200`}
          >
            <div className="flex-1 min-w-0">
              <AccordionTrigger className="px-4 py-3.5 text-left hover:text-inherit">
                <div className="flex items-center justify-between gap-3 min-w-0">
                  <div className="min-w-0 flex-1">
                    {typeof header === "string" ? (
                      <p className="font-bold truncate text-[var(--dil-color-text)]">
                        {header}
                      </p>
                    ) : (
                      header
                    )}
                    {subtitle ? (
                      <p className="text-xs text-[var(--dil-color-muted-text)] mt-0.5 truncate">
                        {subtitle}
                      </p>
                    ) : null}
                  </div>
                  {itemCount !== undefined ? (
                    <Badge
                      variant="outline"
                      className="whitespace-nowrap shrink-0 normal-case tracking-normal"
                    >
                      {`${itemCount} ${itemCount === 1 ? "item" : "items"}`}
                    </Badge>
                  ) : null}
                </div>
              </AccordionTrigger>
            </div>
            {onDelete ? (
              <div className="pr-3 shrink-0">
                <IconButton
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Delete item"
                  title="Delete item"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                  icon={<FontAwesomeIcon icon={faTrash} className="w-4 h-4" />}
                  className="text-[var(--dil-color-danger-text)] border-transparent shadow-none"
                />
              </div>
            ) : null}
          </div>

          <AccordionContent className="px-4 border-t border-[var(--dil-color-border)]">
            <div className="pt-4">{children}</div>
          </AccordionContent>
        </DilAccordionItem>
      </Accordion>
    </div>
  );
}
