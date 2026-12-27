export type ThemeId = "themeA" | "themeB";
export type DensityId = "comfortable" | "compact";

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  tagline: string;
  description: string;
  swatchPrimary: string;
  swatchAccent: string;
}

export const DEFAULT_THEME: ThemeId = "themeA";
export const DEFAULT_DENSITY: DensityId = "comfortable";

export const THEMES: readonly ThemeDefinition[] = [
  {
    id: "themeA",
    label: "themeA",
    tagline: "Emerald & Gold",
    description:
      "Operational workspace anchored in deep emerald primary actions with warm gold accents and cool neutral surfaces.",
    swatchPrimary: "#007a33",
    swatchAccent: "#eab308",
  },
  {
    id: "themeB",
    label: "themeB",
    tagline: "Crimson & Gold",
    description:
      "Operational workspace anchored in deep crimson primary actions with warm gold highlights and warm neutral surfaces.",
    swatchPrimary: "#c8102e",
    swatchAccent: "#f5c400",
  },
] as const;

const THEME_LOOKUP = new Map<string, ThemeId>(
  THEMES.map((item) => [item.id.toLowerCase(), item.id]),
);

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && THEME_LOOKUP.has(value.trim().toLowerCase());
}

export function normalizeTheme(value: unknown, fallback: ThemeId = DEFAULT_THEME): ThemeId {
  if (typeof value !== "string") return fallback;
  return THEME_LOOKUP.get(value.trim().toLowerCase()) ?? fallback;
}

/**
 * Applies the selected theme via data-theme on the target root element (default: <html>).
 * Supports runtime /config.json theme selection without rebuilding container images.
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

const DENSITY_LOOKUP = new Map<string, DensityId>([
  ["comfortable", "comfortable"],
  ["compact", "compact"],
]);

export function applyDensity(
  density: unknown,
  target: HTMLElement | null = typeof document !== "undefined" ? document.documentElement : null,
): DensityId {
  const resolved =
    typeof density === "string"
      ? (DENSITY_LOOKUP.get(density.trim().toLowerCase()) ?? DEFAULT_DENSITY)
      : DEFAULT_DENSITY;
  if (target) {
    target.dataset.density = resolved;
  }
  return resolved;
}
