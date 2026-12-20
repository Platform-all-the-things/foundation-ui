import { describe, expect, it } from "vitest";
import { applyTheme, DEFAULT_THEME, isThemeId, normalizeTheme, THEMES } from "../src/theme";

describe("theme helpers", () => {
  it("exposes canopy and coral living themes with canopy default", () => {
    expect(DEFAULT_THEME).toBe("canopy");
    expect(THEMES.map((item) => item.id)).toEqual(["canopy", "coral"]);
  });

  it("normalizes unknown or mixed-case theme names safely", () => {
    expect(isThemeId("canopy")).toBe(true);
    expect(isThemeId("CORAL")).toBe(true);
    expect(isThemeId("unknown")).toBe(false);

    expect(normalizeTheme("  Coral ")).toBe("coral");
    expect(normalizeTheme("invalid")).toBe("canopy");
    expect(normalizeTheme(undefined, "coral")).toBe("coral");
  });

  it("applies resolved data-theme attribute to target root element", () => {
    const el = document.createElement("div");
    expect(applyTheme("coral", el)).toBe("coral");
    expect(el.dataset.theme).toBe("coral");

    expect(applyTheme("not-a-theme", el)).toBe("canopy");
    expect(el.dataset.theme).toBe("canopy");
  });
});
