import { argbFromHex, themeFromSourceColor } from "@material/material-color-utilities";
import { hexToHsl } from "./utils";

export type ThemeMode = "light" | "dark";

export const FALLBACK_ACCENT = "#6C5CE7";
export const FALLBACK_SECONDARY = "#00C2A8";
export const FALLBACK_TERTIARY = "#FFB86B";

const themeVariableMap: Record<string, string> = {
  accent: "--accent",
  accentForeground: "--accent-foreground",
  accentSoft: "--accent-soft",
  ring: "--ring",
  secondary: "--secondary",
  secondaryForeground: "--secondary-foreground",
  brandVioleta: "--brand-violeta",
  brandTeal: "--brand-teal",
  brandAmber: "--brand-amber",
};

type SchemeTokens = {
  accent: string;
  accentForeground: string;
  accentSoft: string;
  ring: string;
  secondary: string;
  secondaryForeground: string;
  brandVioleta: string;
  brandTeal: string;
  brandAmber: string;
};

export type MaterialThemePalette = Record<ThemeMode, SchemeTokens>;

const toSchemeTokens = (options: {
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  accentSeed: string;
}) => {
  const { primary, onPrimary, secondary, onSecondary, accentSeed } = options;

  return {
    accent: hexToHsl(primary),
    accentForeground: hexToHsl(onPrimary),
    accentSoft: hexToHsl(primary, 0.18),
    ring: hexToHsl(primary),
    secondary: hexToHsl(secondary),
    secondaryForeground: hexToHsl(onSecondary ?? "#0F1116"),
    brandVioleta: hexToHsl(accentSeed),
    brandTeal: hexToHsl(FALLBACK_SECONDARY),
    brandAmber: hexToHsl(FALLBACK_TERTIARY),
  } satisfies SchemeTokens;
};

export const createMaterialTheme = (seed: string = FALLBACK_ACCENT): MaterialThemePalette => {
  try {
    const theme = themeFromSourceColor(argbFromHex(seed));
    const lightScheme = theme.schemes.light.toJSON() as Record<string, string>;
    const darkScheme = theme.schemes.dark.toJSON() as Record<string, string>;

    return {
      light: toSchemeTokens({
        primary: lightScheme.primary,
        onPrimary: lightScheme.onPrimary,
        secondary: FALLBACK_SECONDARY,
        onSecondary: "#0F1116",
        accentSeed: seed,
      }),
      dark: toSchemeTokens({
        primary: darkScheme.primary,
        onPrimary: darkScheme.onPrimary,
        secondary: FALLBACK_SECONDARY,
        onSecondary: "#001514",
        accentSeed: seed,
      }),
    } satisfies MaterialThemePalette;
  } catch (error) {
    return {
      light: toSchemeTokens({
        primary: FALLBACK_ACCENT,
        onPrimary: "#FFFFFF",
        secondary: FALLBACK_SECONDARY,
        onSecondary: "#0F1116",
        accentSeed: FALLBACK_ACCENT,
      }),
      dark: toSchemeTokens({
        primary: FALLBACK_ACCENT,
        onPrimary: "#0F1116",
        secondary: FALLBACK_SECONDARY,
        onSecondary: "#001514",
        accentSeed: FALLBACK_ACCENT,
      }),
    } satisfies MaterialThemePalette;
  }
};

export const applyMaterialTheme = (
  mode: ThemeMode,
  palette: MaterialThemePalette,
) => {
  if (typeof window === "undefined") return;
  const tokens = palette[mode];
  const root = document.documentElement;

  Object.entries(tokens).forEach(([token, value]) => {
    const cssVar = themeVariableMap[token];
    if (!cssVar) return;
    root.style.setProperty(cssVar, value);
  });
};
