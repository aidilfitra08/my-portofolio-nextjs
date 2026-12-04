"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAuthToken, clearAuthToken, isAuthenticated } from "@/lib/auth";
import { loadPortfolioData } from "@/lib/portfolio";
import {
  normalizePortfolioAppearance,
  type PortfolioAppearance,
} from "@/lib/portfolio-theme";
import type { BingoData, PortfolioData } from "@/lib/portfolio-types";
import { usePortfolioAppearance } from "@/components/providers/PortfolioThemeProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCheck,
  faDatabase,
  faSave,
  faSignOut,
  faTerminal,
  faX,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Badge, Button, Card, Spinner, ToastProvider, useToast } from "dil-ui";
import EditAppearance from "../components/EditAppearance";
import EditHeader from "../components/EditHeader";
import EditSkills from "../components/EditSkills";
import EditEducation from "../components/EditEducation";
import EditExperience from "../components/EditExperience";
import EditBingo from "../components/EditBingo";
import EditProjects from "../components/EditProjects";
import EditProfileExtras from "../components/EditProfileExtras";

type TabType =
  | "appearance"
  | "header"
  | "extras"
  | "skills"
  | "education"
  | "experience"
  | "projects"
  | "bingo";

const emptyBingo: BingoData = { texts: [] };

const ADMIN_TABS: ReadonlyArray<{ id: TabType; label: string }> = [
  { id: "appearance", label: "Appearance" },
  { id: "header", label: "Header / About" },
  { id: "extras", label: "Metrics · FAQ · Certs" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "bingo", label: "Bingo" },
];

function AdminDashboardInner() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    appearance,
    savedAppearance,
    resolvedMode,
    setAppearance,
    commitAppearance,
    resetAppearance,
  } = usePortfolioAppearance();

  const [isAuthed, setIsAuthed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<PortfolioData | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("header");
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [saveMessage, setSaveMessage] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (!isAuthenticated()) {
        router.push("/admin/login");
        return;
      }

      setIsAuthed(true);

      const portfolioData = await loadPortfolioData();
      if (portfolioData) {
        const normalizedAppearance = normalizePortfolioAppearance(
          portfolioData.appearance
        );
        setData({
          ...portfolioData,
          appearance: normalizedAppearance,
        });
        commitAppearance(normalizedAppearance);
      }

      setIsLoading(false);
    };

    checkAuth();
  }, [router, commitAppearance]);

  const handleLogout = () => {
    resetAppearance();
    clearAuthToken();
    router.push("/admin/login");
  };

  const handleAppearanceChange = (next: PortfolioAppearance) => {
    const normalized = normalizePortfolioAppearance(next);
    setAppearance(normalized);
    setData((previous) =>
      previous ? { ...previous, appearance: normalized } : previous
    );
  };

  const handleAppearanceReset = () => {
    resetAppearance();
    setData((previous) =>
      previous ? { ...previous, appearance: savedAppearance } : previous
    );
  };

  const handleSave = async () => {
    if (!data) return;

    setIsSaving(true);
    setSaveStatus("idle");

    try {
      const token = getAuthToken();
      const payload: PortfolioData = {
        ...data,
        appearance: normalizePortfolioAppearance(data.appearance ?? appearance),
      };

      const response = await fetch("/api/admin/save-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        if (payload.appearance) {
          commitAppearance(payload.appearance);
        }
        setSaveStatus("success");
        setSaveMessage("Portfolio data saved successfully!");
        toast({
          variant: "success",
          title: "Portfolio saved",
          description: "Changes have been persisted and revalidated.",
        });
        setTimeout(() => setSaveStatus("idle"), 3000);
      } else {
        const errorBody = await response.json().catch(() => ({}));
        const message =
          typeof errorBody.error === "string"
            ? errorBody.error
            : "Failed to save portfolio data";
        setSaveStatus("error");
        setSaveMessage(message);
        toast({
          variant: "error",
          title: "Save failed",
          description: message,
        });
      }
    } catch (error) {
      setSaveStatus("error");
      setSaveMessage("Error saving data");
      toast({
        variant: "error",
        title: "Save error",
        description: "Network or server error while saving portfolio data.",
      });
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDataChange = <Section extends keyof PortfolioData>(
    section: Section,
    newData: PortfolioData[Section]
  ) => {
    setData((previous) =>
      previous ? { ...previous, [section]: newData } : previous
    );
  };

  useEffect(() => {
    const listenScrollEvent = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", listenScrollEvent, { passive: true });
    return () => window.removeEventListener("scroll", listenScrollEvent);
  }, []);

  if (isLoading) {
    return (
      <div className="portfolio-page-shell min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <Spinner size="xl" label="Loading admin panel..." />
          <p className="text-[var(--dil-color-text)]">
            Loading admin panel...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthed || !data) {
    return null;
  }

  const currentAppearance = normalizePortfolioAppearance(
    data.appearance ?? appearance
  );

  return (
    <div className="portfolio-page-shell min-h-screen">
      <div
        className="portfolio-retro-only fixed inset-0 pointer-events-none z-40 opacity-[0.03]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black to-transparent animate-pulse" />
      </div>

      <div className="relative z-10">
        <header
          className={`border-b-2 border-[var(--dil-color-border)] shadow-lg sticky top-0 z-50 backdrop-blur-md ${
            isScrolled
              ? "bg-[var(--dil-color-surface)]"
              : "bg-[var(--dil-color-overlay)]"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faTerminal}
                className="text-[var(--dil-color-primary-text)] text-xl"
              />
              <h1 className="portfolio-heading text-lg sm:text-xl font-bold text-[var(--dil-color-primary-text)]">
                PORTFOLIO ADMIN
              </h1>
              <Badge variant="outline" className="whitespace-nowrap shrink-0">
                v1.1
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {saveStatus !== "idle" ? (
                <Alert
                  variant={saveStatus === "success" ? "success" : "danger"}
                  icon={
                    <FontAwesomeIcon
                      icon={saveStatus === "success" ? faCheck : faX}
                      className="w-3.5 h-3.5"
                    />
                  }
                  className="py-1.5 px-3 text-xs font-semibold"
                >
                  {saveMessage}
                </Alert>
              ) : null}

              <Link
                href="/"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-[var(--dil-radius-sm)] border border-[var(--dil-color-border)] bg-[var(--dil-color-surface)] text-[var(--dil-color-text)] hover:text-[var(--dil-color-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)]"
              >
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-3.5 h-3.5"
                />
                <span>View Site</span>
              </Link>

              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={handleSave}
                disabled={isSaving}
                className="font-bold"
              >
                {isSaving ? (
                  <Spinner size="xs" label="Saving..." />
                ) : (
                  <FontAwesomeIcon icon={faSave} className="w-4 h-4" />
                )}
                <span>{isSaving ? "Saving..." : "Save"}</span>
              </Button>

              <Button
                type="button"
                variant="danger"
                size="md"
                onClick={handleLogout}
                className="font-bold"
              >
                <FontAwesomeIcon icon={faSignOut} className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <Card
                padding="none"
                className="portfolio-card overflow-hidden lg:sticky lg:top-24"
              >
                <div className="p-4 border-b border-[var(--dil-color-border)]">
                  <h2 className="portfolio-heading text-sm font-bold text-[var(--dil-color-primary-text)] flex items-center gap-2">
                    <FontAwesomeIcon icon={faDatabase} className="w-4 h-4" />
                    SECTIONS
                  </h2>
                </div>

                <nav aria-label="Admin sections" className="space-y-0">
                  {ADMIN_TABS.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        aria-current={isActive ? "page" : undefined}
                        className={`w-full text-left px-4 py-3 text-sm border-l-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--dil-color-primary-text)] ${
                          isActive
                            ? "border-[var(--dil-color-primary-text)] bg-[var(--dil-color-surface-subtle)] text-[var(--dil-color-primary-text)] font-bold"
                            : "border-transparent text-[var(--dil-color-text)] hover:bg-[var(--dil-color-surface-subtle)]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card padding="none" className="portfolio-card p-4 sm:p-6">
                {activeTab === "appearance" && (
                  <EditAppearance
                    value={currentAppearance}
                    savedValue={savedAppearance}
                    resolvedMode={resolvedMode}
                    onChange={handleAppearanceChange}
                    onReset={handleAppearanceReset}
                  />
                )}
                {activeTab === "header" && (
                  <EditHeader
                    data={data.header}
                    onChange={(updated) => handleDataChange("header", updated)}
                  />
                )}
                {activeTab === "extras" && (
                  <EditProfileExtras
                    metrics={data.metrics ?? []}
                    faqs={data.faqs ?? []}
                    certifications={data.certifications ?? []}
                    onMetricsChange={(updated) =>
                      handleDataChange("metrics", updated)
                    }
                    onFaqsChange={(updated) => handleDataChange("faqs", updated)}
                    onCertificationsChange={(updated) =>
                      handleDataChange("certifications", updated)
                    }
                  />
                )}
                {activeTab === "skills" && (
                  <EditSkills
                    data={data.skills}
                    onChange={(updated) => handleDataChange("skills", updated)}
                  />
                )}
                {activeTab === "education" && (
                  <EditEducation
                    data={data.education}
                    onChange={(updated) =>
                      handleDataChange("education", updated)
                    }
                  />
                )}
                {activeTab === "experience" && (
                  <EditExperience
                    data={data.experience}
                    onChange={(updated) =>
                      handleDataChange("experience", updated)
                    }
                  />
                )}
                {activeTab === "projects" && (
                  <EditProjects
                    data={data.projects}
                    onChange={(updated) =>
                      handleDataChange("projects", updated)
                    }
                  />
                )}
                {activeTab === "bingo" && (
                  <EditBingo
                    data={data.bingo ?? emptyBingo}
                    onChange={(updated) => handleDataChange("bingo", updated)}
                  />
                )}
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ToastProvider position="bottom-right">
      <AdminDashboardInner />
    </ToastProvider>
  );
}
