"use client";

import { Card } from "dil-ui";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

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
    <section className="py-6 px-4 scroll-mt-20" id="blog">
      <div className="max-w-4xl mx-auto">
        <h2 className="portfolio-heading text-lg font-semibold mb-4 text-[var(--dil-color-secondary-text)]">
          Medium Blog
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article, idx) => (
            <Card
              key={`${article.link}-${idx}`}
              padding="none"
              className="portfolio-card portfolio-card-interactive overflow-hidden hover:-translate-y-1"
            >
              <Link
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="grid grid-cols-12 gap-4 p-4 h-full items-center text-[var(--dil-color-text)] hover:text-[var(--dil-color-primary-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--dil-color-primary-text)]"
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
                  className={`portfolio-heading text-sm md:text-base font-semibold leading-snug ${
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
    </section>
  );
}
