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
      className={`border-l-4 ${borderColor} rounded-r-lg overflow-hidden bg-[#f5f1e8] dark:bg-[#0a0a0a]`}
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
                      <p className="font-bold truncate">{header}</p>
                    ) : (
                      header
                    )}
                    {subtitle ? (
                      <p className="text-xs text-[#6b6b6b] dark:text-[#a0a0a0] mt-0.5 truncate">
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
                  className="text-[#ff6b6b] border-transparent shadow-none hover:bg-[#ff6b6b]/20 hover:text-[#ff6b6b]"
                />
              </div>
            ) : null}
          </div>

          <AccordionContent className="px-4 border-t border-black/10 dark:border-white/10">
            <div className="pt-4">{children}</div>
          </AccordionContent>
        </DilAccordionItem>
      </Accordion>
    </div>
  );
}
