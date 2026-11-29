import { Fragment } from "react";

import {
  parseRichTextBlocks,
  parseRichTextInline,
  type RichTextInline,
} from "@/lib/safe-rich-text";

interface SafeRichTextProps {
  content: string;
  inline?: boolean;
  className?: string;
}

function renderInlines(nodes: RichTextInline[], keyPrefix: string) {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (node.type) {
      case "text":
        return <Fragment key={key}>{node.value}</Fragment>;
      case "bold":
        return (
          <strong
            key={key}
            className="font-semibold text-[var(--dil-color-text)]"
          >
            {node.value}
          </strong>
        );
      case "italic":
        return (
          <em key={key} className="italic">
            {node.value}
          </em>
        );
      case "code":
        return (
          <code
            key={key}
            className="portfolio-mono text-[0.875em] px-1.5 py-0.5 rounded-[var(--dil-radius-xs)] bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] text-[var(--dil-color-primary-text)] break-words"
          >
            {node.value}
          </code>
        );
      case "link": {
        const isMailto = node.href.startsWith("mailto:");
        return (
          <a
            key={key}
            href={node.href}
            target={isMailto ? undefined : "_blank"}
            rel={isMailto ? undefined : "noopener noreferrer"}
            className="text-[var(--dil-color-info-text)] underline underline-offset-2 decoration-1 hover:text-[var(--dil-color-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)] rounded-xs break-words"
          >
            {node.label}
          </a>
        );
      }
    }
  });
}

export default function SafeRichText({
  content,
  inline = false,
  className = "",
}: SafeRichTextProps) {
  const trimmed = content.trim();
  if (!trimmed) return null;

  if (inline) {
    const nodes = parseRichTextInline(content);
    return <span className={className}>{renderInlines(nodes, "inline")}</span>;
  }

  const blocks = parseRichTextBlocks(content);
  if (blocks.length === 0) return null;

  return (
    <div className={`space-y-2.5 ${className}`.trim()}>
      {blocks.map((block, blockIndex) => {
        const key = `block-${blockIndex}`;
        if (block.type === "paragraph") {
          return (
            <p key={key} className="leading-relaxed">
              {renderInlines(block.inlines, key)}
            </p>
          );
        }
        if (block.type === "bullet-list") {
          return (
            <ul key={key} className="list-disc pl-5 space-y-1.5 leading-relaxed">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-li-${itemIndex}`}>
                  {renderInlines(item, `${key}-li-${itemIndex}`)}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <ol key={key} className="list-decimal pl-5 space-y-1.5 leading-relaxed">
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-oli-${itemIndex}`}>
                {renderInlines(item, `${key}-oli-${itemIndex}`)}
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
}
