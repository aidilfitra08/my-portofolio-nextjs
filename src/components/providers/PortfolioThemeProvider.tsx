"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ThemeProvider, themeRegistry, useTheme, type Theme } from "dil-ui";

import { buildThemeFaviconDataUri } from "@/lib/dynamic-favicon";
import {
  DEFAULT_PORTFOLIO_LOCALE,
  PORTFOLIO_LOCALE_STORAGE_KEY,
  getPortfolioMessages,
  parseStoredPortfolioLocale,
  type PortfolioLocale,
  type PortfolioMessages,
} from "@/lib/i18n";
import {
  DEFAULT_PORTFOLIO_APPEARANCE,
  normalizePortfolioAppearance,
  type PortfolioAppearance,
  type PortfolioThemeName,
} from "@/lib/portfolio-theme";

interface PortfolioAppearanceContextValue {
  appearance: PortfolioAppearance;
  savedAppearance: PortfolioAppearance;
  resolvedMode: "light" | "dark";
  setAppearance: (next: PortfolioAppearance) => void;
  commitAppearance: (saved: PortfolioAppearance) => void;
  resetAppearance: () => void;
}

interface PortfolioLocaleContextValue {
  locale: PortfolioLocale;
  setLocale: (next: PortfolioLocale) => void;
  t: PortfolioMessages;
}

const PortfolioAppearanceContext =
  createContext<PortfolioAppearanceContextValue | null>(null);

const PortfolioLocaleContext = createContext<PortfolioLocaleContextValue>({
  locale: DEFAULT_PORTFOLIO_LOCALE,
  setLocale: () => {},
  t: getPortfolioMessages(DEFAULT_PORTFOLIO_LOCALE),
});

/**
 * Enhances the built-in dil-ui preset with the app's self-hosted next/font
 * variables while preserving 100% of dil-ui's colors, shadows, radii, and effects.
 */
function withLoadedFonts(themeName: PortfolioThemeName): Theme {
  const base = themeRegistry[themeName];
  const fontOverrides: Record<
    PortfolioThemeName,
    { fontFamily: string; headingFontFamily: string; monoFontFamily: string }
  > = {
    retroterminal: {
      fontFamily: `var(--font-jetbrains-mono), ${base.light.typography.fontFamily}`,
      headingFontFamily: `var(--font-jetbrains-mono), ${base.light.typography.fontFamily}`,
      monoFontFamily: `var(--font-jetbrains-mono), ${base.light.typography.fontFamily}`,
    },
    neobrutalism: {
      fontFamily: `var(--font-lexend), ${base.light.typography.fontFamily}`,
      headingFontFamily: `var(--font-lexend), ${base.light.typography.fontFamily}`,
      monoFontFamily: `var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace`,
    },
    glassmorphism: {
      fontFamily: `var(--font-geist-sans), ${base.light.typography.fontFamily}`,
      headingFontFamily: `var(--font-source-serif), Georgia, Cambria, serif`,
      monoFontFamily: `var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace`,
    },
    editorial: {
      fontFamily: `var(--font-geist-sans), ${base.light.typography.fontFamily}`,
      headingFontFamily: `var(--font-source-serif), Georgia, Cambria, serif`,
      monoFontFamily: `var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace`,
    },
    minimal: {
      fontFamily: `var(--font-geist-sans), ${base.light.typography.fontFamily}`,
      headingFontFamily: `var(--font-geist-sans), ${base.light.typography.headingFontFamily}`,
      monoFontFamily: `var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace`,
    },
    nordic: {
      fontFamily: `var(--font-geist-sans), ${base.light.typography.fontFamily}`,
      headingFontFamily: `var(--font-geist-sans), ${base.light.typography.headingFontFamily}`,
      monoFontFamily: `var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace`,
    },
  };

  const fonts = fontOverrides[themeName];
  return {
    ...base,
    light: {
      ...base.light,
      typography: { ...base.light.typography, ...fonts },
    },
    dark: {
      ...base.dark,
      typography: { ...base.dark.typography, ...fonts },
    },
  };
}

interface PortfolioThemeBridgeProps {
  appearance: PortfolioAppearance;
  savedAppearance: PortfolioAppearance;
  setAppearance: (next: PortfolioAppearance) => void;
  commitAppearance: (saved: PortfolioAppearance) => void;
  resetAppearance: () => void;
  children: ReactNode;
}

function PortfolioThemeBridge({
  appearance,
  savedAppearance,
  setAppearance,
  commitAppearance,
  resetAppearance,
  children,
}: PortfolioThemeBridgeProps) {
  const { resolvedMode, tokens } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.dilMode = resolvedMode;
    root.style.colorScheme = resolvedMode;
    document.body.style.backgroundColor = tokens.colors.background;
    document.body.style.color = tokens.colors.text;
    document.body.style.fontFamily = tokens.typography.fontFamily;

    const dataUri = buildThemeFaviconDataUri(tokens, resolvedMode);
    let dynamicLink = document.head.querySelector<HTMLLinkElement>(
      'link[data-dil-dynamic-favicon="true"]'
    );
    if (!dynamicLink) {
      dynamicLink = document.createElement("link");
      dynamicLink.rel = "icon";
      dynamicLink.type = "image/svg+xml";
      dynamicLink.setAttribute("sizes", "any");
      dynamicLink.setAttribute("data-dil-dynamic-favicon", "true");
    }
    dynamicLink.href = dataUri;
    if (document.head.firstChild !== dynamicLink) {
      document.head.prepend(dynamicLink);
    }
  }, [resolvedMode, tokens]);

  const contextValue = useMemo<PortfolioAppearanceContextValue>(
    () => ({
      appearance,
      savedAppearance,
      resolvedMode,
      setAppearance,
      commitAppearance,
      resetAppearance,
    }),
    [
      appearance,
      savedAppearance,
      resolvedMode,
      setAppearance,
      commitAppearance,
      resetAppearance,
    ]
  );

  return (
    <PortfolioAppearanceContext.Provider value={contextValue}>
      <div className="portfolio-theme-root min-h-screen">{children}</div>
    </PortfolioAppearanceContext.Provider>
  );
}

interface PortfolioThemeProviderProps {
  initialAppearance?: PortfolioAppearance;
  children: ReactNode;
}

const localeListeners = new Set<() => void>();

function subscribeLocale(listener: () => void) {
  localeListeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    localeListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

function getClientLocaleSnapshot(): PortfolioLocale {
  try {
    return parseStoredPortfolioLocale(
      window.localStorage.getItem(PORTFOLIO_LOCALE_STORAGE_KEY)
    );
  } catch {
    return DEFAULT_PORTFOLIO_LOCALE;
  }
}

function getServerLocaleSnapshot(): PortfolioLocale {
  return DEFAULT_PORTFOLIO_LOCALE;
}

export function PortfolioThemeProvider({
  initialAppearance,
  children,
}: PortfolioThemeProviderProps) {
  const normalizedInitial = useMemo(
    () => normalizePortfolioAppearance(initialAppearance),
    [initialAppearance]
  );

  const [savedAppearance, setSavedAppearance] =
    useState<PortfolioAppearance>(normalizedInitial);
  const [appearance, setAppearanceState] =
    useState<PortfolioAppearance>(normalizedInitial);
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  const setLocale = useCallback((next: PortfolioLocale) => {
    try {
      window.localStorage.setItem(PORTFOLIO_LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
    for (const listener of localeListeners) {
      listener();
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const resolvedTheme = useMemo(
    () => withLoadedFonts(appearance.theme),
    [appearance.theme]
  );

  const setAppearance = useCallback((next: PortfolioAppearance) => {
    setAppearanceState(normalizePortfolioAppearance(next));
  }, []);

  const commitAppearance = useCallback((saved: PortfolioAppearance) => {
    const normalized = normalizePortfolioAppearance(saved);
    setSavedAppearance(normalized);
    setAppearanceState(normalized);
  }, []);

  const resetAppearance = useCallback(() => {
    setAppearanceState(savedAppearance);
  }, [savedAppearance]);

  const localeContextValue = useMemo<PortfolioLocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: getPortfolioMessages(locale),
    }),
    [locale, setLocale]
  );

  return (
    <PortfolioLocaleContext.Provider value={localeContextValue}>
      <ThemeProvider theme={resolvedTheme} mode={appearance.mode}>
        <PortfolioThemeBridge
          appearance={appearance}
          savedAppearance={savedAppearance}
          setAppearance={setAppearance}
          commitAppearance={commitAppearance}
          resetAppearance={resetAppearance}
        >
          {children}
        </PortfolioThemeBridge>
      </ThemeProvider>
    </PortfolioLocaleContext.Provider>
  );
}

export function usePortfolioAppearance(): PortfolioAppearanceContextValue {
  const context = useContext(PortfolioAppearanceContext);
  if (!context) {
    return {
      appearance: DEFAULT_PORTFOLIO_APPEARANCE,
      savedAppearance: DEFAULT_PORTFOLIO_APPEARANCE,
      resolvedMode: "light",
      setAppearance: () => {},
      commitAppearance: () => {},
      resetAppearance: () => {},
    };
  }
  return context;
}

export function usePortfolioLocale(): PortfolioLocaleContextValue {
  return useContext(PortfolioLocaleContext);
}
