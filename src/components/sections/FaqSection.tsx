"use client";

import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
} from "dil-ui";

import {
  usePortfolioAppearance,
  usePortfolioLocale,
} from "@/components/providers/PortfolioThemeProvider";
import SafeRichText from "@/components/shared/SafeRichText";
import type { PortfolioFaq } from "@/lib/portfolio-types";

interface FaqSectionProps {
  faqs?: PortfolioFaq[];
}

export default function FaqSection({ faqs = [] }: FaqSectionProps) {
  const { appearance } = usePortfolioAppearance();
  const { t } = usePortfolioLocale();
  const isRetro = appearance.theme === "retroterminal";
  const isBrutalist = appearance.theme === "neobrutalism";

  if (faqs.length === 0) {
    return null;
  }

  return (
    <section className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20" id="faq">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          {isRetro ? (
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faCircleQuestion}
                className="text-2xl text-[var(--dil-color-info-text)]"
              />
              <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-info-text)]">
                How I Work &amp; FAQ
              </h2>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                {isBrutalist ? "ENGINEERING PRINCIPLES" : t.faqEyebrow}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                {t.faqHeading}
              </h2>
            </div>
          )}
        </div>

        <Card padding="none" className="portfolio-card p-5 sm:p-6">
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((item, index) => (
              <AccordionItem key={`${item.question}-${index}`} value={`faq-${index}`}>
                <AccordionTrigger className="text-left font-semibold">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-[var(--dil-color-muted-text)]">
                  <SafeRichText content={item.answer} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </section>
  );
}
