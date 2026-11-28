import type { PortfolioData } from "./portfolio-types";

// Utility to load portfolio data
// Server: reads from the configured store (json, supabase, or custom backend)
// Client: fetches /api/portfolio with no-store (falling back to /data/portfolio.json)

export const loadPortfolioData = async (): Promise<PortfolioData | null> => {
  try {
    if (typeof window === "undefined") {
      const { readPortfolioDataFromStore } = await import("./portfolio-store");
      return await readPortfolioDataFromStore();
    }

    const apiResponse = await fetch("/api/portfolio", { cache: "no-store" });
    if (apiResponse.ok) {
      return (await apiResponse.json()) as PortfolioData;
    }

    const fallbackResponse = await fetch("/data/portfolio.json", {
      cache: "no-store",
    });
    if (!fallbackResponse.ok) {
      throw new Error("Failed to load portfolio data");
    }
    return (await fallbackResponse.json()) as PortfolioData;
  } catch (error) {
    console.error("Error loading portfolio data:", error);
    return null;
  }
};

export const savePortfolioData = async (data: PortfolioData) => {
  try {
    const response = await fetch("/api/admin/save-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to save portfolio data");
    }

    return await response.json();
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    throw error;
  }
};
