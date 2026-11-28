import fs from "node:fs/promises";
import path from "node:path";

import type { PortfolioData } from "./portfolio-types";

export type PortfolioDataSource = "json" | "supabase" | "backend";

const DEFAULT_SUPABASE_TABLE = "portfolio_documents";
const DEFAULT_DATA_KEY = "default";
const SAFE_SQL_IDENT = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

export function getPortfolioDataSource(): PortfolioDataSource {
  const raw = (process.env.PORTFOLIO_DATA_SOURCE || "json").toLowerCase();
  if (raw === "supabase" || raw === "backend") {
    return raw;
  }
  return "json";
}

function getSupabaseTable(): string {
  const table = process.env.PORTFOLIO_SUPABASE_TABLE || DEFAULT_SUPABASE_TABLE;
  if (!SAFE_SQL_IDENT.test(table)) {
    throw new Error(`Invalid PORTFOLIO_SUPABASE_TABLE value: "${table}"`);
  }
  return table;
}

function getPortfolioKey(): string {
  return process.env.PORTFOLIO_DATA_KEY || DEFAULT_DATA_KEY;
}

function unwrapPortfolioPayload(body: unknown): PortfolioData | null {
  if (!body || typeof body !== "object") return null;
  if (Array.isArray(body)) {
    const first = body[0] as Record<string, unknown> | undefined;
    if (first && typeof first === "object" && "payload" in first) {
      return first.payload as PortfolioData;
    }
    return null;
  }
  const obj = body as Record<string, unknown>;
  if (obj.payload && typeof obj.payload === "object") {
    return obj.payload as PortfolioData;
  }
  if (obj.data && typeof obj.data === "object") {
    return obj.data as PortfolioData;
  }
  return body as PortfolioData;
}

export async function readLocalPortfolioJson(): Promise<PortfolioData | null> {
  const filePath = path.join(process.cwd(), "public", "data", "portfolio.json");
  const file = await fs.readFile(filePath, "utf-8");
  return JSON.parse(file) as PortfolioData;
}

async function readFromSupabase(): Promise<PortfolioData | null> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const apiKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !apiKey) {
    return null;
  }

  const base = supabaseUrl.replace(/\/+$/, "");
  const table = getSupabaseTable();
  const key = getPortfolioKey();
  const endpoint = `${base}/rest/v1/${encodeURIComponent(
    table
  )}?slug=eq.${encodeURIComponent(key)}&select=payload&limit=1`;

  const response = await fetch(endpoint, {
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Supabase read failed (${response.status})`);
  }

  const json: unknown = await response.json();
  return unwrapPortfolioPayload(json);
}

async function writeToSupabase(data: PortfolioData): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error(
      "Supabase storage not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  const base = supabaseUrl.replace(/\/+$/, "");
  const table = getSupabaseTable();
  const key = getPortfolioKey();
  const endpoint = `${base}/rest/v1/${encodeURIComponent(
    table
  )}?on_conflict=slug`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify({
      slug: key,
      payload: data,
      updated_at: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(
      `Supabase save failed (${response.status}): ${details || response.statusText}`
    );
  }
}

async function readFromBackend(): Promise<PortfolioData | null> {
  const backendUrl = process.env.PORTFOLIO_BACKEND_URL;
  if (!backendUrl) {
    return null;
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  const apiKey = process.env.PORTFOLIO_BACKEND_API_KEY;
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(backendUrl, { headers, cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Custom backend read failed (${response.status})`);
  }

  const json: unknown = await response.json();
  return unwrapPortfolioPayload(json);
}

async function writeToBackend(data: PortfolioData): Promise<void> {
  const backendUrl = process.env.PORTFOLIO_BACKEND_URL;
  if (!backendUrl) {
    throw new Error(
      "Custom backend storage not configured. Set PORTFOLIO_BACKEND_URL."
    );
  }

  const method = (
    process.env.PORTFOLIO_BACKEND_SAVE_METHOD || "PUT"
  ).toUpperCase();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = process.env.PORTFOLIO_BACKEND_API_KEY;
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(backendUrl, {
    method,
    headers,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(
      `Custom backend save failed (${response.status}): ${details || response.statusText}`
    );
  }
}

export async function readPortfolioDataFromStore(): Promise<PortfolioData | null> {
  const source = getPortfolioDataSource();

  if (source === "supabase") {
    try {
      const remote = await readFromSupabase();
      if (remote) return remote;
    } catch (error) {
      console.error(
        "Supabase portfolio read failed, falling back to local JSON:",
        error
      );
    }
    return readLocalPortfolioJson();
  }

  if (source === "backend") {
    try {
      const remote = await readFromBackend();
      if (remote) return remote;
    } catch (error) {
      console.error(
        "Custom backend portfolio read failed, falling back to local JSON:",
        error
      );
    }
    return readLocalPortfolioJson();
  }

  return readLocalPortfolioJson();
}

export async function writePortfolioDataToRemoteStore(
  data: PortfolioData
): Promise<{ source: Exclude<PortfolioDataSource, "json">; message: string }> {
  const source = getPortfolioDataSource();
  if (source === "supabase") {
    await writeToSupabase(data);
    return {
      source: "supabase",
      message: "Portfolio data saved to Supabase successfully",
    };
  }
  if (source === "backend") {
    await writeToBackend(data);
    return {
      source: "backend",
      message: "Portfolio data saved to custom backend successfully",
    };
  }
  throw new Error("Remote write called while PORTFOLIO_DATA_SOURCE is json.");
}
