export type ThemeId = "canopy" | "coral";

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  description: string;
  swatch: string;
}

export const DEFAULT_THEME: ThemeId = "canopy";

export const THEMES: readonly ThemeDefinition[] = [
  {
    id: "canopy",
    label: "Canopy",
    description: "Fresh botanical operational workspace with deep forest-teal accents.",
    swatch: "#0f6b5c",
  },
  {
    id: "coral",
    label: "Coral",
    description: "Warm living-reef workspace with coral-terracotta accents and sunlit ivory surfaces.",
    swatch: "#c2410c",
  },
] as const;

const THEME_IDS = new Set<string>(THEMES.map((item) => item.id));

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && THEME_IDS.has(value.trim().toLowerCase());
}

export function normalizeTheme(value: unknown, fallback: ThemeId = DEFAULT_THEME): ThemeId {
  if (typeof value !== "string") return fallback;
  const candidate = value.trim().toLowerCase();
  return THEME_IDS.has(candidate) ? (candidate as ThemeId) : fallback;
}

/**
 * Applies the selected theme via data-theme on the target root element (default: <html>).
 * Designed for runtime /config.json theme selection without rebuilding images.
 */
export function applyTheme(
  theme: unknown,
  target: HTMLElement | null = typeof document !== "undefined" ? document.documentElement : null,
): ThemeId {
  const resolved = normalizeTheme(theme);
  if (target) {
    target.dataset.theme = resolved;
  }
  return resolved;
}
