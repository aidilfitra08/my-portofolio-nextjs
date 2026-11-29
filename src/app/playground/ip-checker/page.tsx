"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCheck,
  faCopy,
  faGlobe,
  faWifi,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Button, Card, Spinner } from "dil-ui";

import PlaygroundShell from "../components/PlaygroundShell";

export default function IPCheckerPage() {
  const [ipInfo, setIpInfo] = useState<{
    ip: string;
    loading: boolean;
    error: string | null;
  }>({
    ip: "",
    loading: true,
    error: null,
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchIP = async () => {
      try {
        const response = await fetch("https://api.ipify.org?format=json");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setIpInfo({
          ip: data.ip,
          loading: false,
          error: null,
        });
      } catch (error) {
        setIpInfo({
          ip: "",
          loading: false,
          error:
            "Failed to fetch IP address: " +
            (error instanceof Error ? error.message : String(error)),
        });
      }
    };

    void fetchIP();
  }, []);

  const copyToClipboard = () => {
    if (!ipInfo.ip) return;
    void navigator.clipboard.writeText(ipInfo.ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <PlaygroundShell
      title="IP Checker"
      retroTitle="[IP_CHECKER]"
      subtitle="Inspect your current public IPv4 address for firewall allowlists or network debugging."
      retroCommand="whoami --ip"
      icon={faGlobe}
      maxWidth="2xl"
    >
      <Card padding="none" className="portfolio-card p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <FontAwesomeIcon
            icon={faWifi}
            className="text-lg text-[var(--dil-color-primary-text)]"
          />
          <h2 className="portfolio-heading text-xl font-bold text-[var(--dil-color-text)]">
            Current Public IP
          </h2>
        </div>

        {ipInfo.loading ? (
          <div className="flex items-center gap-3 py-6 text-sm text-[var(--dil-color-muted-text)]">
            <Spinner size="sm" label="Fetching public IP..." />
            <span>Fetching public IP address...</span>
          </div>
        ) : null}

        {ipInfo.error ? (
          <Alert variant="danger" title="Lookup Failed">
            {ipInfo.error}
          </Alert>
        ) : null}

        {ipInfo.ip ? (
          <div className="space-y-5">
            <div className="rounded-[var(--dil-radius-md)] border-2 border-[var(--dil-color-border)] bg-[var(--dil-color-surface-subtle)] p-6 text-center">
              <div className="portfolio-mono text-2xl sm:text-3xl font-bold text-[var(--dil-color-primary-text)] break-all">
                {ipInfo.ip}
              </div>
              <p className="portfolio-mono text-xs text-[var(--dil-color-muted-text)] mt-2">
                public_ipv4
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={copyToClipboard}
                className="flex-1 font-semibold"
              >
                <FontAwesomeIcon
                  icon={copied ? faCheck : faCopy}
                  className="w-4 h-4"
                />
                <span>{copied ? "Copied" : "Copy IP"}</span>
              </Button>
              <Button
                as="a"
                variant="outline"
                size="md"
                href="https://api.ipify.org?format=json"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 font-semibold"
              >
                <span>View Raw JSON</span>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-3.5 h-3.5"
                />
              </Button>
            </div>

            <Alert variant="info" className="text-xs">
              Data is fetched directly from ipify.org in your browser. Refresh
              the page after toggling a VPN to see updated routing.
            </Alert>
          </div>
        ) : null}
      </Card>
    </PlaygroundShell>
  );
}
