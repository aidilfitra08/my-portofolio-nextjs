import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HTML Viewer",
  description:
    "Split-pane HTML source editor with instant sandboxed live preview in the browser.",
  alternates: {
    canonical: "/playground/html-viewer",
  },
};

export default function HtmlViewerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
