import type { Metadata } from "next";

import RickrolledContent from "@/components/shared/RickrolledContent";
import { RICKROLL_VIDEO_URL, sanitizeProbePath } from "@/lib/honeypot";
import { serializeJsonLd } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "418 — Nice Try (Rickrolled)",
  description:
    "Honeypot decoy triggered. There are no real credentials here — never gonna give you up, never gonna let you down.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "418 — Nice Try (Rickrolled)",
    description:
      "You found the security honeypot trap. Enjoy a classic instead of credentials.",
    type: "website",
  },
};

interface RickrolledPageProps {
  searchParams: Promise<{ probe?: string | string[] }>;
}

export default async function RickrolledPage({
  searchParams,
}: RickrolledPageProps) {
  const resolved = await searchParams;
  const rawProbe = Array.isArray(resolved.probe)
    ? resolved.probe[0]
    : resolved.probe;
  const probedPath = rawProbe ? sanitizeProbePath(rawProbe) : undefined;

  const botReadableNotice = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "HTTP 418 — Rickrolled Honeypot Decoy",
    description:
      "Automated scanner or curious visitor detected. No real secrets or credentials exist on this route. Never gonna give you up.",
    isAccessibleForFree: true,
    mainEntity: {
      "@type": "VideoObject",
      name: "Rick Astley - Never Gonna Give You Up",
      contentUrl: RICKROLL_VIDEO_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(botReadableNotice) }}
      />
      <RickrolledContent probedPath={probedPath} />
    </>
  );
}
