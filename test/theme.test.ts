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
  it("exposes bpAlike and shellAlike themes with bpAlike default", () => {
    expect(DEFAULT_THEME).toBe("bpAlike");
    expect(THEMES.map((item) => item.id)).toEqual(["bpAlike", "shellAlike"]);
  });

  it("normalizes unknown or mixed-case theme names safely", () => {
    expect(isThemeId("bpAlike")).toBe(true);
    expect(isThemeId("SHELLALIKE")).toBe(true);
    expect(isThemeId("unknown")).toBe(false);

    expect(normalizeTheme("  shellalike ")).toBe("shellAlike");
    expect(normalizeTheme("invalid")).toBe("bpAlike");
    expect(normalizeTheme(undefined, "shellAlike")).toBe("shellAlike");
  });

  it("applies resolved data-theme and data-density attributes to target element", () => {
    const el = document.createElement("div");
    expect(applyTheme("shellAlike", el)).toBe("shellAlike");
    expect(el.dataset.theme).toBe("shellAlike");

    expect(applyTheme("not-a-theme", el)).toBe("bpAlike");
    expect(el.dataset.theme).toBe("bpAlike");

    expect(applyDensity("compact", el)).toBe("compact");
    expect(el.dataset.density).toBe("compact");
  });
});
