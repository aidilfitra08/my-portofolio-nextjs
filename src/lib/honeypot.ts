export const HONEYPOT_PATH = "/rickrolled";

export const SENSITIVE_SEGMENTS: ReadonlySet<string> = new Set([
  ".env",
  ".env.local",
  ".env.development",
  ".env.production",
  ".env.staging",
  "credentials",
  "config.json",
  "secrets",
  ".git",
  "package.json",
  "package-lock.json",
  ".npmrc",
  "yarn.lock",
  "wp-login.php",
  "wp-admin",
  "xmlrpc.php",
  "phpinfo.php",
  "phpmyadmin",
  "admin.php",
  "id_rsa",
  ".htpasswd",
  ".aws",
]);

export const HONEYPOT_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Honeypot": "rickrolled",
  "X-Rick-Roll":
    "Never gonna give you up (https://www.youtube.com/watch?v=dQw4w9WgXcQ)",
  "X-Content-Type-Options": "nosniff",
} as const;

export const RICKROLL_VIDEO_URL =
  "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

export const FAKE_CREDENTIALS: ReadonlyArray<{ key: string; value: string }> = [
  { key: "HONEYPOT", value: "true" },
  { key: "STATUS", value: "TROLLED" },
  { key: "DB_PASSWORD", value: "never_gonna_give_you_up" },
  { key: "API_SECRET", value: "never_gonna_let_you_down" },
  { key: "JWT_KEY", value: "never_gonna_run_around_and_desert_you" },
  { key: "RECOVERY_URL", value: RICKROLL_VIDEO_URL },
];

const BOT_UA_PATTERN =
  /curl|wget|python|httpx|aiohttp|go-http-client|libwww|scrapy|nikto|sqlmap|nuclei|nmap|masscan|zgrab|gobuster|dirbuster|feroxbuster|ffuf|burp|postman|insomnia|axios|node-fetch|undici|okhttp|java\/|ruby|php\/|bot|crawler|spider|scanner|headless/i;

const MAX_PROBE_PATH_LENGTH = 80;

export function isSensitivePath(pathname: string): boolean {
  const normalized = pathname.toLowerCase();
  if (normalized.startsWith(HONEYPOT_PATH)) {
    return false;
  }
  const segments = normalized.split("/").filter(Boolean);
  return segments.some((segment) => SENSITIVE_SEGMENTS.has(segment));
}

export interface HeaderReader {
  get(name: string): string | null;
}

export function classifyClient(headers: HeaderReader): "bot" | "browser" {
  const userAgent = (headers.get("user-agent") ?? "").trim();
  if (!userAgent || BOT_UA_PATTERN.test(userAgent)) {
    return "bot";
  }

  const accept = (headers.get("accept") ?? "").toLowerCase();
  if (!accept.includes("text/html")) {
    return "bot";
  }

  return "browser";
}

export function sanitizeProbePath(pathname: string | null | undefined): string {
  const cleaned = (pathname ?? "").replace(/[^\x21-\x7E]/g, "");
  if (!cleaned) {
    return "/";
  }
  const withLeadingSlash = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  return withLeadingSlash.slice(0, MAX_PROBE_PATH_LENGTH);
}

export interface BotDecoyResponse {
  status: number;
  contentType: string;
  body: string;
}

export function buildBotDecoy(pathname: string): BotDecoyResponse {
  const lower = pathname.toLowerCase();

  if (lower.endsWith(".json")) {
    return {
      status: 418,
      contentType: "application/json; charset=utf-8",
      body: JSON.stringify(
        {
          status: "418_RICKROLLED",
          honeypot: true,
          message:
            "Nice try! You hit a decoy honeypot endpoint, not real credentials.",
          anthem: "Never gonna give you up, never gonna let you down.",
          watch: RICKROLL_VIDEO_URL,
        },
        null,
        2
      ),
    };
  }

  const envLines = [
    "# ==============================================================",
    "# HONEYPOT DECOY — HTTP 418 RICKROLLED",
    "# Nice try! There are no real credentials here.",
    "# Never gonna give you up, never gonna let you down.",
    "# ==============================================================",
    ...FAKE_CREDENTIALS.map(({ key, value }) => `${key}="${value}"`),
    "",
  ];

  return {
    status: 418,
    contentType: "text/plain; charset=utf-8",
    body: envLines.join("\n"),
  };
}
