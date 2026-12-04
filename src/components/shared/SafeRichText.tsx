"use client";

import { RichText } from "dil-ui";

interface SafeRichTextProps {
  content: string;
  inline?: boolean;
  className?: string;
}

export default function SafeRichText({
  content,
  inline = false,
  className,
}: SafeRichTextProps) {
  return <RichText content={content} inline={inline} className={className} />;
}
