// src/theme/BrandTheme.tsx — PATCHED for React Navigation v7 `fonts` field
import React, { PropsWithChildren, useMemo } from "react";
import { View } from "react-native";
import { vars, useColorScheme, colorScheme as scheme } from "nativewind";
import {
  DefaultTheme as NavDefaultTheme,
  DarkTheme as NavDarkTheme,
  Theme as NavTheme,
} from "@react-navigation/native";

/** LIGHT — warm modern neutrals with a crisp orange system */
const light = vars({
  "--background": "#fdf6ee",
  "--foreground": "#1f1a17",
  "--card": "#ffffff",
  "--card-foreground": "#1f1a17",
  "--surface": "#fffaf4",
  "--surface-2": "#fff1e4",
  "--surface-3": "#f7e9da",
  "--muted": "#f3e7db",
  "--muted-foreground": "#6b6762",
  "--border": "#efe0cf",
  "--primary": "#f06430",
  "--primary-soft": "#ffe5d2",
  "--primary-foreground": "#ffffff",
  "--accent": "#fff0e0",
  "--accent-foreground": "#7a2d10",
  "--ring": "#f6b38f",
  "--destructive": "#dc2626",
});

/** DARK — softened contrast with warm undertones */
const dark = vars({
  "--background": "#0c0f12",
  "--foreground": "#f4f1ec",
  "--card": "#12161b",
  "--card-foreground": "#f4f1ec",
  "--surface": "#141a20",
  "--surface-2": "#1a222b",
  "--surface-3": "#212b36",
  "--muted": "#202833",
  "--muted-foreground": "#a3a09b",
  "--border": "#2a3441",
  "--primary": "#ff914d",
  "--primary-soft": "#3a2417",
  "--primary-foreground": "#1a1a1a",
  "--accent": "#241b16",
  "--accent-foreground": "#ffd7be",
  "--ring": "#ffb38a",
  "--destructive": "#f87171",
});

export function ThemeProvider({ children }: PropsWithChildren) {
  const { colorScheme } = useColorScheme(); // 'light' | 'dark' | 'system'
  const theme = colorScheme === "dark" ? dark : light;
  return (
    <View style={theme} className="flex-1">
      {children}
    </View>
  );
}

/** Optional manual toggle: 'light' | 'dark' | 'system' */
export const setTheme = (next: "light" | "dark" | "system") => scheme.set(next);

/** Small helper for places where raw strings are needed (e.g., navigator options) */
export const brandColors = {
  light: {
    background: "#fdf6ee",
    foreground: "#1f1a17",
    card: "#ffffff",
    border: "#efe0cf",
    primary: "#f06430",
    primaryForeground: "#ffffff",
    tabInactive: "#7b746d",
    barBackground: "#fffaf4",
    headerBackground: "#fffaf4",
    surface: "#fffaf4",
    surface2: "#fff1e4",
    accent: "#fff0e0",
  },
  dark: {
    background: "#0c0f12",
    foreground: "#f4f1ec",
    card: "#12161b",
    border: "#2a3441",
    primary: "#ff914d",
    primaryForeground: "#1a1a1a",
    tabInactive: "#a3a09b",
    barBackground: "#0c0f12",
    headerBackground: "#0c0f12",
    surface: "#141a20",
    surface2: "#1a222b",
    accent: "#241b16",
  },
} as const;

export function useBrandColors() {
  const { colorScheme } = useColorScheme();
  const mode = colorScheme === "dark" ? "dark" : "light";
  return { mode, colors: brandColors[mode] };
}

/** React Navigation theme object (React Navigation 7 requires `fonts`) */
export function useNavigationTheme(): NavTheme {
  const { colors, mode } = useBrandColors();
  const base = mode === "dark" ? NavDarkTheme : NavDefaultTheme;

  return useMemo<NavTheme>(
    () => ({
      // Keep everything from the base theme (includes `fonts`)
      ...base,
      dark: mode === "dark",
      colors: {
        ...base.colors,
        background: colors.background,
        card: colors.card,
        text: colors.foreground,
        border: colors.border,
        primary: colors.primary,
        notification: "#ea580c",
      },
      // `fonts` comes from the base theme to satisfy v7's Theme type
      fonts: base.fonts,
    }),
    [base, colors, mode]
  );
}
