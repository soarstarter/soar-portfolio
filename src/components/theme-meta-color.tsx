"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

const themeColors = {
  light: "oklch(1 0 0)",
  dark: "oklch(0.145 0 0)",
} as const;

export function ThemeMetaColor() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const color =
      resolvedTheme === "dark" ? themeColors.dark : themeColors.light;
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"][data-managed-theme-color="true"]',
    );

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.dataset.managedThemeColor = "true";
      document.head.append(meta);
    }

    meta.content = color;
    document.documentElement.style.colorScheme =
      resolvedTheme === "dark" ? "dark" : "light";
  }, [resolvedTheme]);

  return null;
}
