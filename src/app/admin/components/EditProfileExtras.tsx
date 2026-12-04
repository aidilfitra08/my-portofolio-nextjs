"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAward,
  faChartSimple,
  faCircleQuestion,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { Button, Card, IconButton, Input, Label, MonthPicker } from "dil-ui";

import {
  formatMonthIsoToLabel,
  parseLabelToMonthIso,
} from "@/lib/portfolio-extras";
import type {
  PortfolioCertification,
  PortfolioFaq,
  PortfolioMetric,
} from "@/lib/portfolio-types";
import FormattedTextEditor from "./FormattedTextEditor";

interface EditProfileExtrasProps {
  metrics: PortfolioMetric[];
  faqs: PortfolioFaq[];
  certifications: PortfolioCertification[];
  onMetricsChange: (next: PortfolioMetric[]) => void;
  onFaqsChange: (next: PortfolioFaq[]) => void;
  onCertificationsChange: (next: PortfolioCertification[]) => void;
}

export default function EditProfileExtras({
  metrics,
  faqs,
  certifications,
  onMetricsChange,
  onFaqsChange,
  onCertificationsChange,
}: EditProfileExtrasProps) {
  const addMetric = () => {
    onMetricsChange([
      ...metrics,
      { label: "New Metric", value: 1, suffix: "+", note: "" },
    ]);
  };

  const updateMetric = (
    index: number,
    patch: Partial<PortfolioMetric>,
  ) => {
    const next = [...metrics];
    next[index] = { ...next[index], ...patch };
    onMetricsChange(next);
  };

  const removeMetric = (index: number) => {
    onMetricsChange(metrics.filter((_, i) => i !== index));
  };

  const addFaq = () => {
    onFaqsChange([
      ...faqs,
      { question: "New Question?", answer: "Share your engineering perspective here." },
    ]);
  };

  const updateFaq = (index: number, patch: Partial<PortfolioFaq>) => {
    const next = [...faqs];
    next[index] = { ...next[index], ...patch };
    onFaqsChange(next);
  };

  const removeFaq = (index: number) => {
    onFaqsChange(faqs.filter((_, i) => i !== index));
  };

  const addCertification = () => {
    onCertificationsChange([
      ...certifications,
      { name: "Certification Name", issuer: "Issuing Organization", date: "Dec 2026", credentialUrl: "" },
    ]);
  };

  const updateCertification = (
    index: number,
    patch: Partial<PortfolioCertification>,
  ) => {
    const next = [...certifications];
    next[index] = { ...next[index], ...patch };
    onCertificationsChange(next);
  };

  const removeCertification = (index: number) => {
    onCertificationsChange(certifications.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      {/* 1. Impact Metrics (Counter + Tooltip) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <FontAwesomeIcon
              icon={faChartSimple}
              className="text-[var(--dil-color-primary-text)] text-lg"
            />
            <h2 className="portfolio-heading text-xl font-bold text-[var(--dil-color-primary-text)]">
              Impact Metrics
            </h2>
          </div>
          <Button type="button" variant="outline" size="xs" onClick={addMetric}>
            <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
            <span>Add Metric</span>
          </Button>
        </div>

        <p className="text-xs text-[var(--dil-color-muted-text)]">
          Displayed as animated Counters below the Hero. Leave empty to auto-derive counts from Experience, Projects, and Skills.
        </p>

        <div className="space-y-3">
          {metrics.map((metric, index) => (
            <Card
              key={index}
              padding="none"
              className="portfolio-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--dil-color-muted-text)]">
                  Metric #{index + 1}
                </span>
                <IconButton
                  type="button"
                  variant="ghost"
                  size="xs"
                  aria-label={`Remove metric ${index + 1}`}
                  onClick={() => removeMetric(index)}
                >
                  <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5 text-[var(--dil-color-danger-text)]" />
                </IconButton>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <Label htmlFor={`metric-label-${index}`} className="text-xs font-bold">
                    Label
                  </Label>
                  <Input
                    id={`metric-label-${index}`}
                    value={metric.label}
                    onChange={(e) => updateMetric(index, { label: e.target.value })}
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`metric-value-${index}`} className="text-xs font-bold">
                    Numeric Value
                  </Label>
                  <Input
                    id={`metric-value-${index}`}
                    type="number"
                    value={String(metric.value)}
                    onChange={(e) => {
                      const num = Number(e.target.value);
                      updateMetric(index, { value: Number.isFinite(num) ? num : 0 });
                    }}
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`metric-prefix-${index}`} className="text-xs font-bold">
                    Prefix
                  </Label>
                  <Input
                    id={`metric-prefix-${index}`}
                    value={metric.prefix ?? ""}
                    placeholder="e.g. +"
                    onChange={(e) => updateMetric(index, { prefix: e.target.value })}
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`metric-suffix-${index}`} className="text-xs font-bold">
                    Suffix
                  </Label>
                  <Input
                    id={`metric-suffix-${index}`}
                    value={metric.suffix ?? ""}
                    placeholder="e.g. +, yrs"
                    onChange={(e) => updateMetric(index, { suffix: e.target.value })}
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor={`metric-note-${index}`} className="text-xs font-bold">
                  Tooltip / Caption Note
                </Label>
                <Input
                  id={`metric-note-${index}`}
                  value={metric.note ?? ""}
                  placeholder="Short factual context shown below and on hover"
                  onChange={(e) => updateMetric(index, { note: e.target.value })}
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 2. Certifications & Credentials (DataTable) */}
      <section className="space-y-4 border-t border-[var(--dil-color-border)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <FontAwesomeIcon
              icon={faAward}
              className="text-[var(--dil-color-secondary-text)] text-lg"
            />
            <h2 className="portfolio-heading text-xl font-bold text-[var(--dil-color-secondary-text)]">
              Certifications &amp; Credentials
            </h2>
          </div>
          <Button type="button" variant="outline" size="xs" onClick={addCertification}>
            <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
            <span>Add Certification</span>
          </Button>
        </div>

        <p className="text-xs text-[var(--dil-color-muted-text)]">
          Displayed as a sortable table on the homepage. Automatically hidden when empty.
        </p>

        <div className="space-y-3">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              padding="none"
              className="portfolio-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--dil-color-muted-text)]">
                  Certification #{index + 1}
                </span>
                <IconButton
                  type="button"
                  variant="ghost"
                  size="xs"
                  aria-label={`Remove certification ${index + 1}`}
                  onClick={() => removeCertification(index)}
                >
                  <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5 text-[var(--dil-color-danger-text)]" />
                </IconButton>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor={`cert-name-${index}`} className="text-xs font-bold">
                    Credential Name
                  </Label>
                  <Input
                    id={`cert-name-${index}`}
                    value={cert.name}
                    onChange={(e) => updateCertification(index, { name: e.target.value })}
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`cert-issuer-${index}`} className="text-xs font-bold">
                    Issuer
                  </Label>
                  <Input
                    id={`cert-issuer-${index}`}
                    value={cert.issuer}
                    onChange={(e) => updateCertification(index, { issuer: e.target.value })}
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`cert-date-${index}`} className="text-xs font-bold">
                    Date
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id={`cert-date-${index}`}
                      value={cert.date}
                      onChange={(e) => updateCertification(index, { date: e.target.value })}
                      className="h-9 text-sm bg-[var(--dil-color-surface)]"
                      placeholder="Dec 2026"
                    />
                    <div className="w-36 shrink-0">
                      <MonthPicker
                        aria-label={`Pick month for certification ${index + 1}`}
                        value={parseLabelToMonthIso(cert.date)}
                        onChange={(e) => {
                          const formatted = formatMonthIsoToLabel(e.target.value);
                          if (formatted) updateCertification(index, { date: formatted });
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`cert-url-${index}`} className="text-xs font-bold">
                    Credential URL (optional)
                  </Label>
                  <Input
                    id={`cert-url-${index}`}
                    type="url"
                    value={cert.credentialUrl ?? ""}
                    placeholder="https://..."
                    onChange={(e) =>
                      updateCertification(index, { credentialUrl: e.target.value })
                    }
                    className="h-9 text-sm bg-[var(--dil-color-surface)]"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Engineering FAQ / How I Work (Accordion + RichTextEditor) */}
      <section className="space-y-4 border-t border-[var(--dil-color-border)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <FontAwesomeIcon
              icon={faCircleQuestion}
              className="text-[var(--dil-color-info-text)] text-lg"
            />
            <h2 className="portfolio-heading text-xl font-bold text-[var(--dil-color-info-text)]">
              Engineering Notes &amp; FAQ
            </h2>
          </div>
          <Button type="button" variant="outline" size="xs" onClick={addFaq}>
            <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
            <span>Add FAQ</span>
          </Button>
        </div>

        <p className="text-xs text-[var(--dil-color-muted-text)]">
          Displayed as an interactive Accordion on the homepage. Answers support safe formatted text.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              padding="none"
              className="portfolio-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--dil-color-muted-text)]">
                  FAQ #{index + 1}
                </span>
                <IconButton
                  type="button"
                  variant="ghost"
                  size="xs"
                  aria-label={`Remove FAQ ${index + 1}`}
                  onClick={() => removeFaq(index)}
                >
                  <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5 text-[var(--dil-color-danger-text)]" />
                </IconButton>
              </div>
              <div className="space-y-1">
                <Label htmlFor={`faq-q-${index}`} className="text-xs font-bold">
                  Question
                </Label>
                <Input
                  id={`faq-q-${index}`}
                  value={faq.question}
                  onChange={(e) => updateFaq(index, { question: e.target.value })}
                  className="h-9 text-sm bg-[var(--dil-color-surface)]"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor={`faq-a-${index}`} className="text-xs font-bold">
                  Answer (formatted text)
                </Label>
                <FormattedTextEditor
                  id={`faq-a-${index}`}
                  value={faq.answer}
                  onChange={(nextVal) => updateFaq(index, { answer: nextVal })}
                  rows={3}
                />
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
