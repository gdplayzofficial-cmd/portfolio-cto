"use client";

import { type ReactNode, useEffect, useMemo } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { applyMaterialTheme, createMaterialTheme } from "@/lib/theme";

const MaterialThemeInitializer = () => {
  const { resolvedTheme } = useTheme();
  const palette = useMemo(() => createMaterialTheme(), []);

  useEffect(() => {
    if (!resolvedTheme) return;
    applyMaterialTheme(resolvedTheme === "dark" ? "dark" : "light", palette);
  }, [palette, resolvedTheme]);

  return null;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MaterialThemeInitializer />
      {children}
    </NextThemesProvider>
  );
};
