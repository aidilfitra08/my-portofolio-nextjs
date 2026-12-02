import type { MetadataRoute } from "next";

import { CANONICAL_SITE_URL } from "@/lib/site-config";

const PUBLIC_PLAYGROUND_ROUTES = [
  "/playground",
  "/playground/format-converter",
  "/playground/llm-token-counter",
  "/playground/secret-generator",
  "/playground/ip-checker",
  "/playground/html-viewer",
  "/playground/clock",
  "/playground/bingo-game",
  "/playground/code-test",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: CANONICAL_SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...PUBLIC_PLAYGROUND_ROUTES.map((route) => ({
      url: `${CANONICAL_SITE_URL}${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "/playground" ? 0.8 : 0.6,
    })),
  ];
}
