import fs from "node:fs";
import path from "node:path";

const SAFE_SQL_IDENT = /^[a-zA-Z_][a-zA-Z0-9_]*$/;
const ALLOWED_THEMES = new Set(["retroterminal", "neobrutalism", "glassmorphism"]);
const ALLOWED_MODES = new Set(["system", "light", "dark"]);

export function loadEnvFile(filePath = path.join(process.cwd(), ".env.local")) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf-8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

export function validatePortfolioData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Portfolio data must be a JSON object.");
  }
  if (!data.header || typeof data.header !== "object") {
    throw new Error("Portfolio data is missing a valid 'header' object.");
  }
  if (!Array.isArray(data.skills)) {
    throw new Error("Portfolio data is missing a 'skills' array.");
  }
  if (!data.education || typeof data.education !== "object") {
    throw new Error(
      "Portfolio data is missing a valid 'education' object or array."
    );
  }
  if (!Array.isArray(data.experience)) {
    throw new Error("Portfolio data is missing an 'experience' array.");
  }
  if (!Array.isArray(data.projects)) {
    throw new Error("Portfolio data is missing a 'projects' array.");
  }
  if (data.appearance !== undefined) {
    if (
      !data.appearance ||
      typeof data.appearance !== "object" ||
      Array.isArray(data.appearance)
    ) {
      throw new Error("Portfolio data 'appearance' must be an object.");
    }
    if (!ALLOWED_THEMES.has(data.appearance.theme)) {
      throw new Error(
        `Portfolio data 'appearance.theme' must be one of ${[...ALLOWED_THEMES].join(", ")}.`
      );
    }
    if (!ALLOWED_MODES.has(data.appearance.mode)) {
      throw new Error(
        `Portfolio data 'appearance.mode' must be one of ${[...ALLOWED_MODES].join(", ")}.`
      );
    }
  }
  return data;
}

export function assertSafeTableName(table) {
  if (!SAFE_SQL_IDENT.test(table)) {
    throw new Error(
      `Invalid table name "${table}". Only letters, digits, and underscores are allowed.`
    );
  }
  return table;
}

export function buildSupabaseSqlUpsert(
  data,
  { table = "portfolio_documents", key = "default" } = {}
) {
  validatePortfolioData(data);
  assertSafeTableName(table);

  const escapedKey = String(key).replaceAll("'", "''");
  const escapedJson = JSON.stringify(data, null, 2).replaceAll("'", "''");

  return [
    `-- Generated portfolio upsert for public.${table} (slug: ${key})`,
    `INSERT INTO public.${table} (slug, payload, updated_at)`,
    `VALUES (`,
    `  '${escapedKey}',`,
    `  '${escapedJson}'::jsonb,`,
    `  NOW()`,
    `)`,
    `ON CONFLICT (slug) DO UPDATE`,
    `SET payload = EXCLUDED.payload,`,
    `    updated_at = NOW();`,
    "",
  ].join("\n");
}

export function unwrapPortfolioResponse(body) {
  if (!body || typeof body !== "object") return null;
  if (Array.isArray(body)) {
    const first = body[0];
    if (first && typeof first === "object" && "payload" in first) {
      return first.payload;
    }
    return null;
  }
  if ("payload" in body && body.payload && typeof body.payload === "object") {
    return body.payload;
  }
  if ("data" in body && body.data && typeof body.data === "object") {
    return body.data;
  }
  return body;
}

export async function pushToSupabase(
  data,
  { supabaseUrl, serviceKey, table = "portfolio_documents", key = "default" }
) {
  validatePortfolioData(data);
  assertSafeTableName(table);
  if (!supabaseUrl) {
    throw new Error("Missing SUPABASE_URL (or pass --url <supabase-url>).");
  }
  if (!serviceKey) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY for Supabase write migration."
    );
  }

  const base = supabaseUrl.replace(/\/+$/, "");
  const endpoint = `${base}/rest/v1/${encodeURIComponent(table)}?on_conflict=slug`;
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
    const text = await response.text().catch(() => "");
    throw new Error(
      `Supabase upsert failed (${response.status}): ${text || response.statusText}`
    );
  }

  return await response.json().catch(() => ({ slug: key }));
}

export async function pullFromSupabase({
  supabaseUrl,
  apiKey,
  table = "portfolio_documents",
  key = "default",
}) {
  assertSafeTableName(table);
  if (!supabaseUrl) {
    throw new Error("Missing SUPABASE_URL (or pass --url <supabase-url>).");
  }
  if (!apiKey) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY for Supabase pull."
    );
  }

  const base = supabaseUrl.replace(/\/+$/, "");
  const endpoint = `${base}/rest/v1/${encodeURIComponent(
    table
  )}?slug=eq.${encodeURIComponent(key)}&select=payload&limit=1`;
  const response = await fetch(endpoint, {
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `Supabase fetch failed (${response.status}): ${text || response.statusText}`
    );
  }

  const json = await response.json();
  const payload = unwrapPortfolioResponse(json);
  return validatePortfolioData(payload);
}

export async function pushToBackend(
  data,
  { backendUrl, apiKey, method = "PUT" }
) {
  validatePortfolioData(data);
  if (!backendUrl) {
    throw new Error(
      "Missing PORTFOLIO_BACKEND_URL (or pass --url <backend-endpoint>)."
    );
  }

  const headers = { "Content-Type": "application/json" };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(backendUrl, {
    method: method.toUpperCase(),
    headers,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `Backend push failed (${response.status}): ${text || response.statusText}`
    );
  }

  return await response.json().catch(() => ({ ok: true }));
}

export async function pullFromBackend({ backendUrl, apiKey }) {
  if (!backendUrl) {
    throw new Error(
      "Missing PORTFOLIO_BACKEND_URL (or pass --url <backend-endpoint>)."
    );
  }

  const headers = { Accept: "application/json" };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
    headers["x-api-key"] = apiKey;
  }

  const response = await fetch(backendUrl, { headers });
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(
      `Backend pull failed (${response.status}): ${text || response.statusText}`
    );
  }

  const json = await response.json();
  const payload = unwrapPortfolioResponse(json);
  return validatePortfolioData(payload);
}

export function parseCliArgs(argv) {
  const args = {
    help: false,
    dryRun: false,
    pull: false,
    target: null,
    source: "json",
    file: "public/data/portfolio.json",
    out: null,
    table: process.env.PORTFOLIO_SUPABASE_TABLE || "portfolio_documents",
    key: process.env.PORTFOLIO_DATA_KEY || "default",
    url: null,
    method: process.env.PORTFOLIO_BACKEND_SAVE_METHOD || "PUT",
  };

  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--help" || flag === "-h") {
      args.help = true;
    } else if (flag === "--dry-run") {
      args.dryRun = true;
    } else if (flag === "--pull") {
      args.pull = true;
    } else if (flag === "--target") {
      args.target = argv[++i] ?? null;
    } else if (flag === "--source") {
      args.source = argv[++i] ?? "json";
    } else if (flag === "--file") {
      args.file = argv[++i] ?? args.file;
    } else if (flag === "--out") {
      args.out = argv[++i] ?? null;
    } else if (flag === "--table") {
      args.table = argv[++i] ?? args.table;
    } else if (flag === "--key") {
      args.key = argv[++i] ?? args.key;
    } else if (flag === "--url") {
      args.url = argv[++i] ?? null;
    } else if (flag === "--method") {
      args.method = argv[++i] ?? args.method;
    } else {
      throw new Error(`Unknown option: ${flag}`);
    }
  }

  return args;
}

export function summarizePortfolioData(data) {
  const educationCount = Array.isArray(data.education)
    ? data.education.length
    : data.education
    ? 1
    : 0;
  return {
    name: data.header?.name ?? "Unknown",
    title: data.header?.title ?? "",
    skillCategories: data.skills.length,
    experienceEntries: data.experience.length,
    educationEntries: educationCount,
    projects: data.projects.length,
    bingoTexts: data.bingo?.texts?.length ?? 0,
  };
}
