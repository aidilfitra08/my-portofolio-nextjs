"use client";

import { Card, Counter, Tooltip, TooltipContent, TooltipTrigger } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import type { PortfolioMetric } from "@/lib/portfolio-types";

interface MetricsStripProps {
  metrics: PortfolioMetric[];
}

export default function MetricsStrip({ metrics }: MetricsStripProps) {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";

  if (!metrics || metrics.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Engineering highlights"
      className="px-4 sm:px-6 lg:px-8 pb-4"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
            metrics.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {metrics.map((metric, index) => {
            const cardBody = (
              <Card
                padding="none"
                className="portfolio-card p-5 h-full flex flex-col justify-between gap-2"
              >
                <p
                  className={`text-xs font-bold uppercase tracking-wider text-[var(--dil-color-muted-text)] ${
                    isRetro ? "portfolio-mono" : ""
                  }`}
                >
                  {isRetro ? `[${metric.label}]` : metric.label}
                </p>
                <div className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-primary-text)] tabular-nums">
                  <Counter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                {metric.note ? (
                  <p className="text-xs text-[var(--dil-color-muted-text)] leading-snug">
                    {metric.note}
                  </p>
                ) : null}
              </Card>
            );

            return metric.note ? (
              <Tooltip key={`${metric.label}-${index}`}>
                <TooltipTrigger asChild>
                  <div tabIndex={0} className="rounded-[var(--dil-radius-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]">
                    {cardBody}
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top">{metric.note}</TooltipContent>
              </Tooltip>
            ) : (
              <div key={`${metric.label}-${index}`}>{cardBody}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
