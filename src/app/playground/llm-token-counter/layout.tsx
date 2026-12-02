import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LLM Token Counter",
  description:
    "Estimate prompt and completion token counts alongside per-million API pricing for popular LLM models.",
  alternates: {
    canonical: "/playground/llm-token-counter",
  },
};

export default function LlmTokenCounterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
