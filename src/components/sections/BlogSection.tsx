"use client";

import { Card } from "dil-ui";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";

interface Article {
  title: string;
  link: string;
  image?: string | null;
  pubDate?: string;
  categories?: string[];
}

export default function BlogPage() {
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

  return (
    <section className="py-6 px-4" id="blog">
      <PortfolioThemeProvider>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-normal mb-4">
            <span className="text-purple-700 dark:text-purple-400">
              Medium Blog
            </span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {articles.map((article, idx) => (
              <Card
                key={`${article.link}-${idx}`}
                padding="none"
                className="vintage-card dark:bg-[#1a1a1a] border-2 border-accent-green/40 hover:border-accent-green rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <Link
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-12 gap-4 p-4 h-full items-center text-[#2a2a2a] dark:text-[#e0e0e0] hover:text-accent-green dark:hover:text-accent-green transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-green"
                >
                  {article.image ? (
                    <div className="col-span-5 overflow-hidden rounded-lg">
                      <Image
                        aria-hidden
                        src={article.image}
                        alt=""
                        width={500}
                        height={500}
                        className="w-full h-auto object-cover rounded-lg"
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  <h3
                    className={`text-sm md:text-base font-semibold leading-snug ${
                      article.image ? "col-span-7" : "col-span-12"
                    }`}
                  >
                    {article.title}
                  </h3>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </PortfolioThemeProvider>
    </section>
  );
}
