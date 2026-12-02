import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Playground",
    template: "%s | AidilDev",
  },
  description:
    "Interactive developer tools and web experiments by Aidil Fitra — Format Converter, LLM Token Counter, Secret Generator, IP Checker, HTML Viewer, and more.",
  alternates: {
    canonical: "/playground",
  },
};

export default function PlaygroundLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
