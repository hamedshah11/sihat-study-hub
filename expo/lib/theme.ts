import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
// Florence: "Study by lamplight." Night ward and Lamplight carry the brand, Linen is the paper;
// Fraunces for display, Instrument Sans for everything else; things settle like a lamp being set down.
export const palette = {
  light: {
    background: "#fbf6ec",
    foreground: "#141b2d",
    card: "#ffffff",
    cardForeground: "#141b2d",
    primary: "#141b2d",
    primaryForeground: "#fbf6ec",
    secondary: "#f1ece2",
    secondaryForeground: "#141b2d",
    muted: "#f1ece2",
    mutedForeground: "#5d6680",
    destructive: "#a23a4b",
    destructiveForeground: "#ffffff",
    border: "#efe8dc",
    input: "#8f8271",
  },
  dark: {
    background: "#141b2d",
    foreground: "#fbf6ec",
    card: "#1e2740",
    cardForeground: "#fbf6ec",
    primary: "#f4b23e",
    primaryForeground: "#141b2d",
    secondary: "#283150",
    secondaryForeground: "#fbf6ec",
    muted: "#232c46",
    mutedForeground: "#9aa3ba",
    destructive: "#e2737f",
    destructiveForeground: "#141b2d",
    border: "#2c3756",
    input: "#68759c",
  },
} as const;

// Fixed brand colours, the same in both appearances (Night screens: welcome, tour, session complete).
export const brand = {
  night: "#141b2d",
  nightPanel: "#1e2740",
  lamp: "#f4b23e",
  linen: "#fbf6ec",
  deepAmber: "#9c5a08",
  mist: "#9aa3ba",
  roseRing: "#29324d",
} as const;

// Petal colours identify subjects only, in the brand book's order. Never for status.
export const petals = ["#f4b23e", "#8bb8f0", "#8cc5a2", "#b9a4f2", "#e2737f", "#6fc7c0", "#e9773e", "#e8d9b0"] as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
