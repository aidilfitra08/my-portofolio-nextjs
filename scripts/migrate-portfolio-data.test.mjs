import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

import {
  buildSupabaseSqlUpsert,
  parseCliArgs,
  validatePortfolioData,
} from "./lib/portfolio-migration-core.mjs";

const execFileAsync = promisify(execFile);
const REPO_ROOT = process.cwd();
const CLI_PATH = path.join(REPO_ROOT, "scripts", "migrate-portfolio-data.mjs");
const SAMPLE_JSON_PATH = path.join(
  REPO_ROOT,
  "public",
  "data",
  "portfolio.json"
);

async function startMockServer(handler) {
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const bodyText = Buffer.concat(chunks).toString("utf-8");
    const parsedBody = bodyText ? JSON.parse(bodyText) : null;
    await handler(req, res, parsedBody);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

test("validatePortfolioData accepts real portfolio.json and rejects invalid payloads", async () => {
  const raw = await fs.readFile(SAMPLE_JSON_PATH, "utf-8");
  const data = JSON.parse(raw);
  assert.doesNotThrow(() => validatePortfolioData(data));

  assert.throws(() => validatePortfolioData(null), /object/i);
  assert.throws(
    () => validatePortfolioData({ header: { name: "Aidil" } }),
    /skills/i
  );
  assert.throws(
    () =>
      validatePortfolioData({
        ...data,
        appearance: { theme: "unknown", mode: "system" },
      }),
    /appearance\.theme/i
  );
  assert.throws(
    () =>
      validatePortfolioData({
        ...data,
        appearance: { theme: "neobrutalism", mode: "midnight" },
      }),
    /appearance\.mode/i
  );
});

test("buildSupabaseSqlUpsert escapes single quotes and targets configured table and slug", () => {
  const sql = buildSupabaseSqlUpsert(
    {
      header: {
        greeting: "Hello,",
        name: "Aidil's Portfolio",
        title: "Engineer",
        description: "Test",
        location: "Indonesia",
      },
      skills: [],
      education: [],
      experience: [],
      projects: [],
    },
    { table: "portfolio_documents", key: "primary" }
  );

  assert.match(sql, /INSERT INTO public\.portfolio_documents/i);
  assert.match(sql, /'primary'/);
  assert.match(sql, /Aidil''s Portfolio/);
  assert.match(sql, /ON CONFLICT \(slug\) DO UPDATE/i);
});

test("parseCliArgs parses push, pull, dry-run, and custom options", () => {
  const parsed = parseCliArgs([
    "--target",
    "supabase",
    "--dry-run",
    "--table",
    "custom_docs",
    "--key",
    "prod",
  ]);
  assert.equal(parsed.target, "supabase");
  assert.equal(parsed.dryRun, true);
  assert.equal(parsed.table, "custom_docs");
  assert.equal(parsed.key, "prod");
});

test("CLI --target supabase pushes payload with PostgREST headers and upsert query", async () => {
  const received = [];
  const mock = await startMockServer((req, res, body) => {
    received.push({
      method: req.method,
      url: req.url,
      headers: req.headers,
      body,
    });
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify([{ slug: "default" }]));
  });

  try {
    const { stdout } = await execFileAsync(
      process.execPath,
      [CLI_PATH, "--target", "supabase", "--url", mock.url, "--key", "default"],
      {
        cwd: REPO_ROOT,
        env: {
          ...process.env,
          SUPABASE_SERVICE_ROLE_KEY: "test-service-role-key",
        },
      }
    );

    assert.match(stdout, /migrated/i);
    assert.equal(received.length, 1);
    assert.equal(received[0].method, "POST");
    assert.equal(
      received[0].url,
      "/rest/v1/portfolio_documents?on_conflict=slug"
    );
    assert.equal(received[0].headers.apikey, "test-service-role-key");
    assert.equal(
      received[0].headers.authorization,
      "Bearer test-service-role-key"
    );
    assert.match(
      String(received[0].headers.prefer),
      /resolution=merge-duplicates/
    );
    assert.equal(received[0].body.slug, "default");
    assert.equal(received[0].body.payload.header.name, "Aidil");
  } finally {
    await mock.close();
  }
});

test("CLI --target backend pushes payload using configured method and bearer token", async () => {
  const received = [];
  const mock = await startMockServer((req, res, body) => {
    received.push({
      method: req.method,
      url: req.url,
      headers: req.headers,
      body,
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
  });

  try {
    await execFileAsync(
      process.execPath,
      [
        CLI_PATH,
        "--target",
        "backend",
        "--url",
        `${mock.url}/api/v1/portfolio`,
        "--method",
        "PUT",
      ],
      {
        cwd: REPO_ROOT,
        env: {
          ...process.env,
          PORTFOLIO_BACKEND_API_KEY: "backend-secret",
        },
      }
    );

    assert.equal(received.length, 1);
    assert.equal(received[0].method, "PUT");
    assert.equal(received[0].url, "/api/v1/portfolio");
    assert.equal(received[0].headers.authorization, "Bearer backend-secret");
    assert.equal(received[0].body.header.name, "Aidil");
  } finally {
    await mock.close();
  }
});

test("CLI --pull --source backend unwraps envelope and writes validated JSON file", async () => {
  const raw = JSON.parse(await fs.readFile(SAMPLE_JSON_PATH, "utf-8"));
  const mock = await startMockServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ data: { ...raw, header: { ...raw.header, name: "Aidil Remote" } } }));
  });

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "portfolio-cli-"));
  const outPath = path.join(tmpDir, "pulled.json");

  try {
    await execFileAsync(
      process.execPath,
      [
        CLI_PATH,
        "--pull",
        "--source",
        "backend",
        "--url",
        `${mock.url}/api/v1/portfolio`,
        "--out",
        outPath,
      ],
      { cwd: REPO_ROOT }
    );

    const written = JSON.parse(await fs.readFile(outPath, "utf-8"));
    assert.equal(written.header.name, "Aidil Remote");
  } finally {
    await mock.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});
