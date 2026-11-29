import assert from "node:assert/strict";
import test from "node:test";

import {
  buildThemeFaviconDataUri,
  buildThemeFaviconSvg,
  deriveFaviconRadius,
} from "./dynamic-favicon.ts";

const sampleRetroDark = {
  colors: {
    primary: "#00FF41",
    secondary: "#FFB000",
    background: "#0D0D0D",
    surface: "#1A1A1A",
    text: "#FFFFFF",
    border: "rgba(0, 255, 65, 0.3)",
    success: "#00FF41",
    warning: "#FFB000",
    danger: "#FF6B6B",
    muted: "#A3A3A3",
    info: "#00D9FF",
    paper: "#1A1A1A",
    ink: "#0A0A0A",
    terminal: "#00FF41",
    overlay: "rgba(13, 13, 13, 0.9)",
  },
  radius: { xs: "2px", sm: "4px", md: "8px", lg: "12px", xl: "16px", "2xl": "24px" },
};

const sampleNeoLight = {
  colors: {
    ...sampleRetroDark.colors,
    primary: "#FFE600",
    ink: "#121212",
    border: "#000000",
  },
  radius: { xs: "0px", sm: "2px", md: "2px", lg: "2px", xl: "8px", "2xl": "12px" },
};

const sampleGlassDark = {
  colors: {
    ...sampleRetroDark.colors,
    primary: "#5EEAD4",
    ink: "#08131F",
  },
  radius: { xs: "6px", sm: "10px", md: "14px", lg: "18px", xl: "24px", "2xl": "32px" },
};

test("deriveFaviconRadius maps theme radius.md proportionally into crisp 64x64 viewBox range", () => {
  assert.equal(deriveFaviconRadius("0px"), 4);
  assert.equal(deriveFaviconRadius("2px"), 4);
  assert.equal(deriveFaviconRadius("8px"), 10);
  assert.equal(deriveFaviconRadius("14px"), 18);
  assert.equal(deriveFaviconRadius("32px"), 18);
  assert.equal(deriveFaviconRadius(undefined), 12);
});

test("buildThemeFaviconSvg reflects theme primary accent, ink background, and dark-tab border contrast", () => {
  const retroDarkSvg = buildThemeFaviconSvg(sampleRetroDark, "dark");
  assert.match(retroDarkSvg, /viewBox="0 0 64 64"/);
  assert.match(retroDarkSvg, /fill="#00FF41"/);
  assert.match(retroDarkSvg, /stroke="#00FF41"/);
  assert.match(retroDarkSvg, /rx="10"/);

  const neoLightSvg = buildThemeFaviconSvg(sampleNeoLight, "light");
  assert.match(neoLightSvg, /fill="#FFE600"/);
  assert.match(neoLightSvg, /fill="#121212"/);
  assert.match(neoLightSvg, /rx="4"/);

  const glassDarkSvg = buildThemeFaviconSvg(sampleGlassDark, "dark");
  assert.match(glassDarkSvg, /fill="#5EEAD4"/);
  assert.match(glassDarkSvg, /fill="#08131F"/);
  assert.match(glassDarkSvg, /rx="18"/);
});

test("buildThemeFaviconSvg safely falls back when a custom theme provides non-hex or light ink colors", () => {
  const futureTheme = {
    colors: {
      ...sampleRetroDark.colors,
      ink: "#FFFFFF",
      background: "#F8FAFC",
      primary: "#0A0A0A",
      secondary: "#38BDF8",
    },
    radius: { md: "10px" },
  };
  const svg = buildThemeFaviconSvg(futureTheme, "light");
  assert.match(svg, /fill="#111111"/);
  assert.match(svg, /fill="#38BDF8"/);
});

test("buildThemeFaviconDataUri encodes a valid SVG data URI", () => {
  const uri = buildThemeFaviconDataUri(sampleNeoLight, "light");
  assert.ok(uri.startsWith("data:image/svg+xml;charset=utf-8,"));
  assert.ok(decodeURIComponent(uri).includes("<svg "));
});
