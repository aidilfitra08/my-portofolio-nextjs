import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Format Converter",
  description:
    "Convert structured data between CSV, JSON, YAML, XML, TSV, and TOON locally in your browser with token estimates.",
  alternates: {
    canonical: "/playground/format-converter",
  },
};

export default function FormatConverterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
