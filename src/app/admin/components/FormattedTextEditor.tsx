"use client";

import { RichTextEditor } from "dil-ui";

interface FormattedTextEditorProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  allowLists?: boolean;
  inlinePreview?: boolean;
  ariaLabel?: string;
}

export default function FormattedTextEditor({
  id,
  value,
  onChange,
  rows = 4,
  placeholder,
  allowLists = true,
  inlinePreview = false,
  ariaLabel,
}: FormattedTextEditorProps) {
  return (
    <RichTextEditor
      id={id}
      value={value}
      onChange={onChange}
      rows={rows}
      placeholder={placeholder}
      allowLists={allowLists}
      inlinePreview={inlinePreview}
      aria-label={ariaLabel}
    />
  );
}
