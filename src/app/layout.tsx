import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Lexend, Source_Serif_4 } from "next/font/google";
import "dil-ui/styles.css";
import "./globals.css";
import "simplebar-react/dist/simplebar.min.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";
import { readPortfolioDataFromStore } from "@/lib/portfolio-store";
import {
  DEFAULT_PORTFOLIO_APPEARANCE,
  normalizePortfolioAppearance,
  type PortfolioAppearance,
} from "@/lib/portfolio-theme";

config.autoAddCss = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

async function loadInitialAppearance(): Promise<PortfolioAppearance> {
  try {
    const data = await readPortfolioDataFromStore();
    return normalizePortfolioAppearance(data?.appearance);
  } catch {
    return DEFAULT_PORTFOLIO_APPEARANCE;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialAppearance = await loadInitialAppearance();
  const ssrMode = initialAppearance.mode === "dark" ? "dark" : "light";

  return (
    <html
      className={`${geistSans.variable} ${jetBrainsMono.variable} ${lexend.variable} ${sourceSerif.variable} scroll-smooth`}
      lang="en"
      data-dil-mode={ssrMode}
    >
      <body className="antialiased">
        <PortfolioThemeProvider initialAppearance={initialAppearance}>
          {children}
        </PortfolioThemeProvider>
      </body>
    </html>
  );
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://www.aidildev.space");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AidilDev — Aidil Fitra | Backend Software Engineer",
  description:
    "Aidil Fitra — Backend Software Engineer building Java & Spring Boot microservices, Go REST APIs, and full-stack web applications.",

  openGraph: {
    title: "AidilDev — Aidil Fitra | Backend Software Engineer",
    description:
      "Backend Software Engineer building Java & Spring Boot microservices, Go REST APIs, and full-stack web applications.",
    url: siteUrl,
    siteName: "Aidil Fitra Portfolio",
    locale: "en-US",
    type: "website",
  },

  icons: {
    icon: [
      {
        url: "/favicon-dynamic.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        url: "/icon-192.png",
        type: "image/png",
        sizes: "192x192",
      },
      {
        url: "/favicon-light.ico",
        type: "image/x-icon",
        media: "(prefers-color-scheme: light)",
        sizes: "any",
      },
      {
        url: "/favicon-dark.ico",
        type: "image/x-icon",
        media: "(prefers-color-scheme: dark)",
        sizes: "any",
      },
      {
        url: "/favicon.ico",
        type: "image/x-icon",
        sizes: "any",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  generator: "Next.js",
  applicationName: "Aidil Portfolio",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Aidil Fitra",
    "Full Stack Developer",
    "Portfolio",
    "Web Developer",
    "Mobile Developer",
    "Software Engineer",
    "AidilDev",
    "Aidil Fitra Portfolio",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  category: "technology",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};
