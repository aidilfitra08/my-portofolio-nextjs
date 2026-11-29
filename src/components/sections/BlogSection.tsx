"use client";

import { Card } from "dil-ui";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";

interface Article {
  title: string;
  link: string;
  image?: string | null;
  pubDate?: string;
  categories?: string[];
}

export default function BlogPage() {
  const { appearance } = usePortfolioAppearance();
  const theme = appearance.theme;
  const isRetro = theme === "retroterminal";
  const isBrutalist = theme === "neobrutalism";

  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    let active = true;

    fetch("/api/medium")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: unknown) => {
        if (active && Array.isArray(data)) {
          setArticles(data as Article[]);
        }
      })
      .catch(() => {
        if (active) {
          setArticles([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20" id="blog">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          {isRetro ? (
            <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-secondary-text)]">
              Medium Blog
            </h2>
          ) : (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                {isBrutalist ? "05 / WRITING" : "Articles"}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                Writing &amp; Notes
              </h2>
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article, idx) => (
            <Card
              key={`${article.link}-${idx}`}
              padding="none"
              className="portfolio-card portfolio-card-interactive overflow-hidden hover:-translate-y-0.5"
            >
              <Link
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="grid grid-cols-12 gap-4 p-5 h-full items-center text-[var(--dil-color-text)] hover:text-[var(--dil-color-primary-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--dil-color-primary-text)]"
              >
                {article.image ? (
                  <div className="col-span-5 overflow-hidden rounded-[var(--dil-radius-sm)]">
                    <Image
                      aria-hidden
                      src={article.image}
                      alt=""
                      width={500}
                      height={500}
                      className="w-full h-auto object-cover rounded-[var(--dil-radius-sm)]"
                      loading="lazy"
                    />
                  </div>
                ) : null}
                <div
                  className={`space-y-1.5 ${
                    article.image ? "col-span-7" : "col-span-12"
                  }`}
                >
                  <h3 className="portfolio-heading text-base md:text-lg font-semibold leading-snug">
                    {article.title}
                  </h3>
                  {article.pubDate ? (
                    <p className="text-xs text-[var(--dil-color-muted-text)]">
                      {new Date(article.pubDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  ) : null}
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
