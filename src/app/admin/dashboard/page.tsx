"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAuthToken, clearAuthToken, isAuthenticated } from "@/lib/auth";
import { loadPortfolioData } from "@/lib/portfolio";
import type { BingoData, PortfolioData } from "@/lib/portfolio-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faDatabase,
  faSave,
  faSignOut,
  faTerminal,
  faX,
} from "@fortawesome/free-solid-svg-icons";
import { Badge, Button, Card, Spinner } from "dil-ui";
import { PortfolioThemeProvider } from "@/components/providers/PortfolioThemeProvider";
import EditHeader from "../components/EditHeader";
import EditSkills from "../components/EditSkills";
import EditEducation from "../components/EditEducation";
import EditExperience from "../components/EditExperience";
import EditBingo from "../components/EditBingo";
import EditProjects from "../components/EditProjects";

type TabType =
  | "header"
  | "skills"
  | "education"
  | "experience"
  | "projects"
  | "bingo";

const emptyBingo: BingoData = { texts: [] };

const ADMIN_TABS: ReadonlyArray<{ id: TabType; label: string }> = [
  { id: "header", label: "Header / About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "bingo", label: "Bingo" },
];

export default function AdminDashboard() {
  const router = useRouter();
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

      // Load portfolio data
      const portfolioData = await loadPortfolioData();
      if (portfolioData) {
        setData(portfolioData);
      }

      setIsLoading(false);
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    clearAuthToken();
    router.push("/admin/login");
  };

  const handleSave = async () => {
    if (!data) return;

    setIsSaving(true);
    setSaveStatus("idle");

    try {
      const token = getAuthToken();
      const response = await fetch("/api/admin/save-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSaveStatus("success");
        setSaveMessage("Portfolio data saved successfully!");
        setTimeout(() => setSaveStatus("idle"), 3000);
      } else {
        setSaveStatus("error");
        setSaveMessage("Failed to save portfolio data");
      }
    } catch (error) {
      setSaveStatus("error");
      setSaveMessage("Error saving data");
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
      <PortfolioThemeProvider>
        <div className="min-h-screen bg-[#f5f1e8] dark:bg-[#0d0d0d] flex items-center justify-center font-mono">
          <div className="flex flex-col items-center gap-4 text-center">
            <Spinner size="xl" label="Loading admin panel..." />
            <p className="text-[#2a2a2a] dark:text-[#e0e0e0]">
              Loading admin panel...
            </p>
          </div>
        </div>
      </PortfolioThemeProvider>
    );
  }

  if (!isAuthed || !data) {
    return null;
  }

  return (
    <PortfolioThemeProvider>
      <div className="min-h-screen bg-[#f5f1e8] dark:bg-[#0d0d0d] text-[#2a2a2a] dark:text-[#e0e0e0] font-mono">
        {/* Scanline effect */}
        <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.03]">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-black to-transparent animate-pulse" />
        </div>

        <div className="relative z-10">
          {/* Header Bar */}
          <header
            className={`border-b-2 border-accent-green shadow-lg sticky top-0 z-50 ${
              isScrolled
                ? "bg-[#f5f1e8] dark:bg-[#0d0d0d]"
                : "bg-[#f5f1e8]/95 dark:bg-[#0d0d0d]/95 backdrop-blur-md"
            } transition-all duration-100`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faTerminal}
                  className="text-accent-green text-xl"
                />
                <h1 className="text-lg sm:text-xl font-bold text-accent-green">
                  PORTFOLIO ADMIN
                </h1>
                <Badge variant="outline" className="whitespace-nowrap shrink-0">
                  v1.0
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {saveStatus !== "idle" ? (
                  <div
                    role={saveStatus === "error" ? "alert" : "status"}
                    className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded font-semibold ${
                      saveStatus === "success"
                        ? "bg-accent-green/20 text-[#14532d] dark:text-accent-green border border-accent-green/40"
                        : "bg-[#ff6b6b]/20 text-[#991b1b] dark:text-[#ffb4b4] border border-[#ff6b6b]/40"
                    }`}
                  >
                    <FontAwesomeIcon
                      icon={saveStatus === "success" ? faCheck : faX}
                      className="w-4 h-4 shrink-0"
                    />
                    <span>{saveMessage}</span>
                  </div>
                ) : null}

                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="border-accent-green text-accent-green font-bold hover:bg-accent-green hover:text-black"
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

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Sidebar Navigation - stays in page flow on mobile */}
              <div className="lg:col-span-1">
                <Card
                  padding="none"
                  className="vintage-card dark:bg-[#1a1a1a] rounded-lg border-2 border-[#2a2a2a]/20 dark:border-accent-green/30 overflow-hidden lg:sticky lg:top-24"
                >
                  <div className="p-4 border-b border-[#2a2a2a]/20 dark:border-accent-green/30">
                    <h2 className="text-sm font-bold text-accent-green flex items-center gap-2">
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
                          className={`w-full text-left px-4 py-3 text-sm border-l-4 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-green ${
                            isActive
                              ? "border-accent-green bg-accent-green/15 text-[#1a1a1a] dark:text-accent-green font-bold"
                              : "border-transparent text-[#2a2a2a] dark:text-[#c0c0c0] hover:bg-accent-green/10 hover:text-[#1a1a1a] dark:hover:text-white"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </nav>
                </Card>
              </div>

              {/* Content Area */}
              <div className="lg:col-span-3">
                <Card
                  padding="none"
                  className="vintage-card dark:bg-[#1a1a1a] rounded-lg border-2 border-[#2a2a2a]/20 dark:border-accent-green/30 p-4 sm:p-6"
                >
                  {activeTab === "header" && (
                    <EditHeader
                      data={data.header}
                      onChange={(updated) =>
                        handleDataChange("header", updated)
                      }
                    />
                  )}
                  {activeTab === "skills" && (
                    <EditSkills
                      data={data.skills}
                      onChange={(updated) =>
                        handleDataChange("skills", updated)
                      }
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
    </PortfolioThemeProvider>
  );
}
