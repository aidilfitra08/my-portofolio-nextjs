"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "dil-ui";

interface PortfolioThemeProviderProps {
  children: ReactNode;
}

export function PortfolioThemeProvider({
  children,
}: PortfolioThemeProviderProps) {
  return (
    <ThemeProvider theme="retroterminal" mode="system">
      {children}
    </ThemeProvider>
  );
}
