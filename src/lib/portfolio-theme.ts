export const PORTFOLIO_THEME_NAMES = [
  "retroterminal",
  "neobrutalism",
  "glassmorphism",
  "editorial",
  "minimal",
  "nordic",
] as const;

export type PortfolioThemeName = (typeof PORTFOLIO_THEME_NAMES)[number];

export const PORTFOLIO_THEME_MODES = ["system", "light", "dark"] as const;

export type PortfolioThemeMode = (typeof PORTFOLIO_THEME_MODES)[number];

export interface PortfolioAppearance {
  theme: PortfolioThemeName;
  mode: PortfolioThemeMode;
}

export const DEFAULT_PORTFOLIO_APPEARANCE: PortfolioAppearance = {
  theme: "retroterminal",
  mode: "system",
};

export interface PortfolioThemeOption {
  id: PortfolioThemeName;
  label: string;
  tagline: string;
  typography: string;
}

export interface PortfolioModeOption {
  id: PortfolioThemeMode;
  label: string;
  description: string;
}

export const PORTFOLIO_THEME_OPTIONS: ReadonlyArray<PortfolioThemeOption> = [
  {
    id: "retroterminal",
    label: "Retro Terminal",
    tagline:
      "Warm paper & phosphor CRT terminal palette with crisp monospace rhythm.",
    typography: "JetBrains Mono / Monospace",
  },
  {
    id: "neobrutalism",
    label: "Neo-Brutalism",
    tagline:
      "Bold ink borders, hard offset shadows, and high-impact geometric sans.",
    typography: "Lexend / Geometric Sans",
  },
  {
    id: "glassmorphism",
    label: "Glassmorphism",
    tagline:
      "Frosted translucent layers, airy depth, and editorial serif headings.",
    typography: "Source Serif 4 + Geist Sans",
  },
  {
    id: "editorial",
    label: "Editorial",
    tagline:
      "Neutral Swiss publication aesthetic with warm paper, hairline borders, and calm contrast.",
    typography: "Source Serif 4 + Geist Sans",
  },
  {
    id: "minimal",
    label: "Minimal",
    tagline:
      "Monochrome zinc & slate surfaces with sharp ink contrast and clean hairline borders.",
    typography: "Geist Sans + JetBrains Mono",
  },
  {
    id: "nordic",
    label: "Nordic",
    tagline:
      "Calm Scandinavian stone-mist surfaces, deep spruce primary, and warm clay secondary.",
    typography: "Geist Sans + JetBrains Mono",
  },
];

export const PORTFOLIO_MODE_OPTIONS: ReadonlyArray<PortfolioModeOption> = [
  {
    id: "system",
    label: "System",
    description: "Follows each visitor's OS light/dark preference automatically.",
  },
  {
    id: "light",
    label: "Light",
    description: "Always renders the light palette regardless of OS preference.",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Always renders the dark palette regardless of OS preference.",
  },
];

export function isPortfolioThemeName(
  value: unknown
): value is PortfolioThemeName {
  return (
    typeof value === "string" &&
    (PORTFOLIO_THEME_NAMES as readonly string[]).includes(value)
  );
}

export function isPortfolioThemeMode(
  value: unknown
): value is PortfolioThemeMode {
  return (
    typeof value === "string" &&
    (PORTFOLIO_THEME_MODES as readonly string[]).includes(value)
  );
}

export function normalizePortfolioAppearance(
  input: unknown
): PortfolioAppearance {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ...DEFAULT_PORTFOLIO_APPEARANCE };
  }

  const candidate = input as Record<string, unknown>;
  return {
    theme: isPortfolioThemeName(candidate.theme)
      ? candidate.theme
      : DEFAULT_PORTFOLIO_APPEARANCE.theme,
    mode: isPortfolioThemeMode(candidate.mode)
      ? candidate.mode
      : DEFAULT_PORTFOLIO_APPEARANCE.mode,
  };
}

export type AppearanceValidationResult =
  | { ok: true; value: PortfolioAppearance }
  | { ok: false; error: string };

export function validatePortfolioAppearance(
  input: unknown
): AppearanceValidationResult {
  if (input === undefined) {
    return { ok: true, value: { ...DEFAULT_PORTFOLIO_APPEARANCE } };
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      ok: false,
      error: "Invalid appearance settings: expected an object with theme and mode.",
    };
  }

  const candidate = input as Record<string, unknown>;

  if (!isPortfolioThemeName(candidate.theme)) {
    return {
      ok: false,
      error: `Invalid appearance.theme: expected one of ${PORTFOLIO_THEME_NAMES.join(", ")}.`,
    };
  }

  if (!isPortfolioThemeMode(candidate.mode)) {
    return {
      ok: false,
      error: `Invalid appearance.mode: expected one of ${PORTFOLIO_THEME_MODES.join(", ")}.`,
    };
  }

  return {
    ok: true,
    value: {
      theme: candidate.theme,
      mode: candidate.mode,
    },
  };
}
