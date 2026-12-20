import { useEffect, useState } from "react";
import type { GlobalProvider } from "@ladle/react";
import "../src/styles/themes/canopy.css";
import "../src/styles/themes/coral.css";
import "../src/styles/tokens.css";
import { applyTheme, DEFAULT_THEME, THEMES, type ThemeId } from "../src/theme";

export const Provider: GlobalProvider = ({ children }) => {
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <div data-theme={theme} className="fui-ladle-stage">
      <div className="fui-ladle-bar" role="region" aria-label="Theme preview toolbar">
        <span className="fui-ladle-bar-title">foundation-ui theme</span>
        <div className="fui-ladle-theme-group" role="group" aria-label="Select theme">
          {THEMES.map((item) => (
            <button
              key={item.id}
              id={`ladle-theme-${item.id}`}
              type="button"
              className={`fui-btn fui-btn-sm ${
                theme === item.id ? "fui-btn-primary" : "fui-btn-secondary"
              }`}
              aria-pressed={theme === item.id}
              onClick={() => setTheme(item.id)}
            >
              <span
                className="fui-swatch-dot"
                style={{ backgroundColor: item.swatch }}
                aria-hidden="true"
              />
              {item.label}
            </button>
          ))}
        </div>
        <span className="fui-ladle-bar-meta">
          <code className="fui-mono">data-theme=&quot;{theme}&quot;</code>
        </span>
      </div>
      <div className="fui-ladle-canvas">{children}</div>
    </div>
  );
};
