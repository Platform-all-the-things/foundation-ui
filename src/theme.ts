export type ThemeId = "bpAlike" | "shellAlike";
export type DensityId = "comfortable" | "compact";

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  tagline: string;
  description: string;
  swatchPrimary: string;
  swatchAccent: string;
}

export const DEFAULT_THEME: ThemeId = "bpAlike";
export const DEFAULT_DENSITY: DensityId = "comfortable";

export const THEMES: readonly ThemeDefinition[] = [
  {
    id: "bpAlike",
    label: "bpAlike",
    tagline: "Energy Emerald & Helios Gold",
    description:
      "High-precision operational workspace anchored in deep energy emerald with solar gold accents and cool technical surfaces.",
    swatchPrimary: "#007a33",
    swatchAccent: "#eab308",
  },
  {
    id: "shellAlike",
    label: "shellAlike",
    tagline: "Signal Crimson & Pecten Gold",
    description:
      "Bold downstream industrial workspace anchored in signal crimson with golden highlights and warm mineral surfaces.",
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

export function applyDensity(
  density: DensityId,
  target: HTMLElement | null = typeof document !== "undefined" ? document.documentElement : null,
): DensityId {
  if (target) {
    target.dataset.density = density;
  }
  return density;
}
