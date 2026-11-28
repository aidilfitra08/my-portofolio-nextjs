#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";

import {
  buildSupabaseSqlUpsert,
  loadEnvFile,
  parseCliArgs,
  pullFromBackend,
  pullFromSupabase,
  pushToBackend,
  pushToSupabase,
  summarizePortfolioData,
  validatePortfolioData,
} from "./lib/portfolio-migration-core.mjs";

const HELP_TEXT = `
Portfolio Data Migration CLI

Migrate public/data/portfolio.json to Supabase, your own REST backend, or a SQL upsert script
— and optionally pull remote data back to JSON.

Usage:
  npm run migrate:data -- --target <supabase|backend|sql> [options]
  npm run migrate:data -- --pull --source <supabase|backend> [options]

Options:
  --target <supabase|backend|sql>  Migration destination
  --pull                           Pull remote portfolio data into a local JSON file
  --source <json|supabase|backend> Source store (default: json)
  --file <path>                    Input JSON path (default: public/data/portfolio.json)
  --out <path>                     Output file path (for --target sql or --pull)
  --table <name>                   Supabase table name (default: portfolio_documents)
  --key <slug>                     Portfolio document slug/key (default: default)
  --url <url>                      Override SUPABASE_URL or PORTFOLIO_BACKEND_URL
  --method <PUT|POST>              HTTP method for custom backend push (default: PUT)
  --dry-run                        Validate and preview without writing remotely
  -h, --help                       Show this help message

Examples:
  npm run migrate:data -- --target supabase --dry-run
  npm run migrate:data -- --target supabase
  npm run migrate:data -- --target sql --out supabase/seed-portfolio.sql
  npm run migrate:data -- --target backend --url https://api.aidildev.space/v1/portfolio
  npm run migrate:data -- --pull --source supabase --out public/data/portfolio.json
`.trim();

async function main() {
  loadEnvFile();
  const args = parseCliArgs(process.argv.slice(2));

  if (args.help || (!args.target && !args.pull)) {
    console.log(HELP_TEXT);
    return;
  }

  if (args.pull) {
    let remoteData;
    if (args.source === "supabase") {
      remoteData = await pullFromSupabase({
        supabaseUrl: args.url || process.env.SUPABASE_URL,
        apiKey:
          process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY,
        table: args.table,
        key: args.key,
      });
    } else if (args.source === "backend") {
      remoteData = await pullFromBackend({
        backendUrl: args.url || process.env.PORTFOLIO_BACKEND_URL,
        apiKey: process.env.PORTFOLIO_BACKEND_API_KEY,
      });
    } else {
      throw new Error(
        `--pull requires --source supabase or --source backend (got "${args.source}").`
      );
    }

    const summary = summarizePortfolioData(remoteData);
    const outPath = path.resolve(args.out || args.file);
    if (args.dryRun) {
      console.log("[dry-run] Validated remote data from", args.source);
      console.log(JSON.stringify({ outPath, summary }, null, 2));
      return;
    }

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(
      outPath,
      `${JSON.stringify(remoteData, null, 2)}\n`,
      "utf-8"
    );
    console.log(`Pulled portfolio data from ${args.source} -> ${outPath}`);
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  const inputPath = path.resolve(args.file);
  const raw = await fs.readFile(inputPath, "utf-8");
  const data = validatePortfolioData(JSON.parse(raw));
  const summary = summarizePortfolioData(data);

  if (args.target === "sql") {
    const sql = buildSupabaseSqlUpsert(data, {
      table: args.table,
      key: args.key,
    });
    if (args.dryRun) {
      console.log("[dry-run] SQL upsert validated for", args.table);
      console.log(JSON.stringify({ table: args.table, key: args.key, summary }, null, 2));
      return;
    }
    if (args.out) {
      const outPath = path.resolve(args.out);
      await fs.mkdir(path.dirname(outPath), { recursive: true });
      await fs.writeFile(outPath, sql, "utf-8");
      console.log(`Generated SQL migration -> ${outPath}`);
    } else {
      console.log(sql);
    }
    return;
  }

  if (args.target === "supabase") {
    const supabaseUrl = args.url || process.env.SUPABASE_URL;
    if (args.dryRun) {
      console.log("[dry-run] Ready to migrate portfolio data to Supabase");
      console.log(
        JSON.stringify(
          {
            target: "supabase",
            supabaseUrl: supabaseUrl || "(not set)",
            table: args.table,
            key: args.key,
            summary,
          },
          null,
          2
        )
      );
      return;
    }
    await pushToSupabase(data, {
      supabaseUrl,
      serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      table: args.table,
      key: args.key,
    });
    console.log(
      `Migrated portfolio data -> Supabase table "${args.table}" (slug: "${args.key}")`
    );
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  if (args.target === "backend") {
    const backendUrl = args.url || process.env.PORTFOLIO_BACKEND_URL;
    if (args.dryRun) {
      console.log("[dry-run] Ready to migrate portfolio data to custom backend");
      console.log(
        JSON.stringify(
          {
            target: "backend",
            backendUrl: backendUrl || "(not set)",
            method: args.method.toUpperCase(),
            summary,
          },
          null,
          2
        )
      );
      return;
    }
    await pushToBackend(data, {
      backendUrl,
      apiKey: process.env.PORTFOLIO_BACKEND_API_KEY,
      method: args.method,
    });
    console.log(
      `Migrated portfolio data -> custom backend (${args.method.toUpperCase()} ${backendUrl})`
    );
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  throw new Error(
    `Unsupported target "${args.target}". Use supabase, backend, or sql.`
  );
}

main().catch((error) => {
  console.error("Migration failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
