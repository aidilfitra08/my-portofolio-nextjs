"use client";

import { useMemo, useState } from "react";
import { faAward, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Card, DataTable, type DataTableSort } from "dil-ui";

import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import type { PortfolioCertification } from "@/lib/portfolio-types";

interface CertificationsSectionProps {
  certifications?: PortfolioCertification[];
}

export default function CertificationsSection({
  certifications = [],
}: CertificationsSectionProps) {
  const { appearance } = usePortfolioAppearance();
  const isRetro = appearance.theme === "retroterminal";
  const isBrutalist = appearance.theme === "neobrutalism";

  const [sort, setSort] = useState<DataTableSort>({
    column: "date",
    direction: "descending",
  });

  const sortedRows = useMemo(() => {
    const items = [...certifications];
    items.sort((a, b) => {
      const key = sort.column as keyof PortfolioCertification;
      const cmp = String(a[key] ?? "").localeCompare(String(b[key] ?? ""));
      return sort.direction === "ascending" ? cmp : -cmp;
    });
    return items.map((item) => ({
      name: item.name,
      issuer: item.issuer,
      date: item.date,
      credential: item.credentialUrl && item.credentialUrl !== "#" ? (
        <Button
          as="a"
          href={item.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="xs"
          aria-label={`Verify ${item.name} credential`}
        >
          <span>Verify</span>
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" />
        </Button>
      ) : (
        <span className="text-xs text-[var(--dil-color-muted-text)]">—</span>
      ),
    }));
  }, [certifications, sort]);

  if (certifications.length === 0) {
    return null;
  }

  return (
    <section
      className="py-4 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      id="certifications"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          {isRetro ? (
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faAward}
                className="text-2xl text-[var(--dil-color-primary-text)]"
              />
              <h2 className="portfolio-heading text-2xl md:text-3xl font-bold text-[var(--dil-color-primary-text)]">
                Certifications &amp; Credentials
              </h2>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--dil-color-muted-text)]">
                {isBrutalist ? "05 / CREDENTIALS" : "Credentials"}
              </p>
              <h2 className="portfolio-heading text-3xl md:text-4xl font-bold text-[var(--dil-color-text)]">
                Certifications &amp; Achievements
              </h2>
            </div>
          )}
        </div>

        <Card padding="none" className="portfolio-card overflow-hidden">
          <div className="overflow-x-auto">
            <DataTable
              header={[
                { key: "name", label: "Credential", sortable: true },
                { key: "issuer", label: "Issuer", sortable: true },
                { key: "date", label: "Date", sortable: true },
                { key: "credential", label: "Link", sortable: false },
              ]}
              data={sortedRows}
              sortable
              striped
              sort={sort}
              onSortChange={setSort}
              className="w-full min-w-[32rem]"
            />
          </div>
        </Card>
      </div>
    </section>
  );
}
