import { stripRichTextSyntax } from "dil-ui/rich-text";

import type { PortfolioData } from "./portfolio-types";

export { stripRichTextSyntax };

export const CANONICAL_SITE_URL = "https://www.aidildev.space";

export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : CANONICAL_SITE_URL);
  return configured.replace(/\/+$/, "");
}

export function buildPortfolioStructuredData(data: PortfolioData | null) {
  const siteUrl = CANONICAL_SITE_URL;
  const title = data?.header?.title || "Backend Software Engineer";
  const rawDescription =
    data?.header?.description ||
    "Backend Software Engineer building Java & Spring Boot microservices, Go REST APIs, and full-stack web applications.";
  const description = stripRichTextSyntax(rawDescription);
  const location = data?.header?.location || "Indonesia";
  const knowsAbout = Array.from(
    new Set((data?.skills ?? []).flatMap((group) => group.items).filter(Boolean))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "AidilDev",
        alternateName: "Aidil Fitra Portfolio",
        description,
        inLanguage: "en-US",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Aidil Fitra",
        alternateName: "AidilDev",
        url: siteUrl,
        image: `${siteUrl}/icon-192.png`,
        jobTitle: title,
        description,
        homeLocation: {
          "@type": "Country",
          name: location,
        },
        sameAs: [
          "https://github.com/aidilfitra08",
          "https://www.linkedin.com/in/aidil-fitra",
        ],
        ...(knowsAbout.length > 0 ? { knowsAbout } : {}),
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
