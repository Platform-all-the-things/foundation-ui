import { describe, expect, it } from "vitest";
import {
  applyDensity,
  applyTheme,
  DEFAULT_THEME,
  isThemeId,
  normalizeTheme,
  THEMES,
} from "../src/theme";

describe("theme helpers", () => {
  it("exposes themeA and themeB with themeA default", () => {
    expect(DEFAULT_THEME).toBe("themeA");
    expect(THEMES.map((item) => item.id)).toEqual(["themeA", "themeB"]);
  });

  it("normalizes unknown or mixed-case theme names safely", () => {
    expect(isThemeId("themeA")).toBe(true);
    expect(isThemeId("THEMEB")).toBe(true);
    expect(isThemeId("unknown")).toBe(false);

    expect(normalizeTheme("  themeb ")).toBe("themeB");
    expect(normalizeTheme("invalid")).toBe("themeA");
    expect(normalizeTheme(undefined, "themeB")).toBe("themeB");
  });

  it("applies resolved data-theme and data-density attributes to target element", () => {
    const el = document.createElement("div");
    expect(applyTheme("themeB", el)).toBe("themeB");
    expect(el.dataset.theme).toBe("themeB");

    expect(applyTheme("not-a-theme", el)).toBe("themeA");
    expect(el.dataset.theme).toBe("themeA");

    expect(applyDensity("compact", el)).toBe("compact");
    expect(el.dataset.density).toBe("compact");
  });
});
