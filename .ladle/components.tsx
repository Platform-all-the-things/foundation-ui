import { useEffect, useState } from "react";
import type { GlobalProvider } from "@ladle/react";
import "../src/styles/themes/bpAlike.css";
import "../src/styles/themes/shellAlike.css";
import "../src/styles/tokens.css";
import {
  applyDensity,
  applyTheme,
  DEFAULT_DENSITY,
  DEFAULT_THEME,
  THEMES,
  type DensityId,
  type ThemeId,
} from "../src/theme";

export const Provider: GlobalProvider = ({ children }) => {
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [density, setDensity] = useState<DensityId>(DEFAULT_DENSITY);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyDensity(density);
  }, [density]);

  const activeDef = THEMES.find((item) => item.id === theme) ?? THEMES[0];

  return (
    <div data-theme={theme} data-density={density} className="fui-ladle-stage">
      <div className="fui-ladle-bar" role="region" aria-label="Design system theme and density controls">
        <div className="fui-ladle-bar-left">
          <span className="fui-ladle-bar-title">foundation-ui</span>
          <span className="fui-ladle-bar-sub">
            Energy Operations Design System · {activeDef.tagline}
          </span>
        </div>

        <div className="fui-ladle-controls">
          <div className="fui-ladle-segmented" role="group" aria-label="Select brand theme">
            {THEMES.map((item) => (
              <button
                key={item.id}
                id={`ladle-theme-${item.id}`}
                type="button"
                className={`fui-btn fui-btn-sm ${
                  theme === item.id ? "fui-btn-primary" : "fui-btn-ghost"
                }`}
                aria-pressed={theme === item.id}
                onClick={() => setTheme(item.id)}
              >
                <span
                  className="fui-dual-swatch"
                  style={{
                    background: `linear-gradient(135deg, ${item.swatchPrimary} 55%, ${item.swatchAccent} 55%)`,
                  }}
                  aria-hidden="true"
                />
                {item.label}
              </button>
            ))}
          </div>

          <div className="fui-ladle-segmented" role="group" aria-label="Select layout density">
            {(["comfortable", "compact"] as const).map((mode) => (
              <button
                key={mode}
                id={`ladle-density-${mode}`}
                type="button"
                className={`fui-btn fui-btn-sm ${
                  density === mode ? "fui-btn-secondary" : "fui-btn-ghost"
                }`}
                aria-pressed={density === mode}
                onClick={() => setDensity(mode)}
              >
                {mode === "comfortable" ? "Comfortable" : "Compact"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fui-ladle-canvas">{children}</div>
    </div>
  );
};
