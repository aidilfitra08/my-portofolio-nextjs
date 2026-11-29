export interface FaviconThemeTokensLike {
  colors: {
    primary: string;
    secondary?: string;
    ink?: string;
    background?: string;
    border?: string;
  };
  radius?: {
    md?: string;
  };
}

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

function relativeLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const [dark, light] = lumA < lumB ? [lumA, lumB] : [lumB, lumA];
  return (light + 0.05) / (dark + 0.05);
}

function isDarkHex(hex: string | undefined): hex is string {
  return Boolean(hex && HEX_COLOR.test(hex) && relativeLuminance(hex) < 0.14);
}

function pickHighContrastAccent(
  bg: string,
  candidates: Array<string | undefined>
): string {
  for (const color of candidates) {
    if (color && HEX_COLOR.test(color) && contrastRatio(bg, color) >= 3.0) {
      return color;
    }
  }
  return "#FFFFFF";
}

export function deriveFaviconRadius(radiusMd?: string): number {
  if (!radiusMd) return 12;
  const parsed = Number.parseFloat(radiusMd);
  if (!Number.isFinite(parsed)) return 12;
  const scaled = Math.round(parsed * 1.28);
  return Math.max(4, Math.min(18, scaled));
}

export function buildThemeFaviconSvg(
  tokens: FaviconThemeTokensLike,
  resolvedMode: "light" | "dark"
): string {
  const bg = isDarkHex(tokens.colors.ink)
    ? tokens.colors.ink
    : isDarkHex(tokens.colors.background)
    ? tokens.colors.background
    : "#111111";

  const fg = "#FFFFFF";
  const accent = pickHighContrastAccent(bg, [
    tokens.colors.primary,
    tokens.colors.secondary,
  ]);

  const border =
    resolvedMode === "dark"
      ? pickHighContrastAccent("#202124", [
          tokens.colors.primary,
          "#FFFFFF",
        ])
      : bg;

  const rx = deriveFaviconRadius(tokens.radius?.md);

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">',
    `<rect x="3" y="3" width="58" height="58" rx="${rx}" fill="${bg}" stroke="${border}" stroke-width="3"/>`,
    `<path d="M11 47L22.5 16H30.5L42 47H34.2L31.7 39.6H21.3L18.8 47H11ZM23.4 33.4H29.6L26.5 24.1L23.4 33.4Z" fill="${fg}"/>`,
    `<rect x="44" y="40" width="11" height="7" rx="1.5" fill="${accent}"/>`,
    "</svg>",
  ].join("");
}

export function buildThemeFaviconDataUri(
  tokens: FaviconThemeTokensLike,
  resolvedMode: "light" | "dark"
): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    buildThemeFaviconSvg(tokens, resolvedMode)
  )}`;
}
