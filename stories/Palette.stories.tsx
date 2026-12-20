import type { Story } from "@ladle/react";
import { Badge, Button, Callout, THEMES } from "../src";
import { DocFrame } from "./DocFrame";

const SWATCHES = [
  { name: "Brand Primary", cssVar: "--fui-brand-primary" },
  { name: "Brand Accent", cssVar: "--fui-brand-accent" },
  { name: "Brand Tint", cssVar: "--fui-brand-tint" },
  { name: "Canvas", cssVar: "--fui-surface-canvas" },
  { name: "Card Surface", cssVar: "--fui-surface-card" },
  { name: "Selected Row", cssVar: "--fui-surface-selected" },
  { name: "Approve Green", cssVar: "--fui-status-approve-bg" },
  { name: "Reject Crimson", cssVar: "--fui-status-reject-bg" },
  { name: "Warning Tint", cssVar: "--fui-status-warn-tint" },
];

export const SideBySideThemes: Story = () => (
  <DocFrame
    category="Foundation / Multi-Tenant Theming"
    title="bpAlike vs shellAlike Brand Themes"
    lead="Same immutable component code and container image — switched at runtime via data-theme. Brand primaries and accent bars shift per operator while safety status contrast stays locked to WCAG AA."
    tag="2 Energy Themes"
  >
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 20 }}>
      {THEMES.map((theme) => (
        <section
          key={theme.id}
          data-theme={theme.id}
          style={{
            background: "var(--fui-surface-canvas)",
            color: "var(--fui-text-primary)",
            border: "1px solid var(--fui-border-subtle)",
            borderRadius: "var(--fui-radius-lg)",
            overflow: "hidden",
            boxShadow: "var(--fui-shadow-sm)",
          }}
        >
          <div style={{ height: 4, background: "var(--fui-brand-accent-bar)" }} />
          <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 17 }}>{theme.label}</h3>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--fui-text-muted)" }}>
                  {theme.tagline}
                </p>
              </div>
              <Badge tone="brand" size="md" dot>
                data-theme=&quot;{theme.id}&quot;
              </Badge>
            </div>

            <p style={{ margin: 0, fontSize: 13, color: "var(--fui-text-secondary)" }}>
              {theme.description}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
              {SWATCHES.map((swatch) => (
                <div
                  key={swatch.cssVar}
                  style={{
                    background: "var(--fui-surface-card)",
                    border: "1px solid var(--fui-border-subtle)",
                    borderRadius: "var(--fui-radius-sm)",
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      height: 28,
                      borderRadius: 4,
                      background: `var(${swatch.cssVar})`,
                      border: "1px solid var(--fui-border-subtle)",
                      marginBottom: 6,
                    }}
                  />
                  <div style={{ fontSize: 11, fontWeight: 700 }}>{swatch.name}</div>
                  <div className="fui-mono" style={{ fontSize: 10, color: "var(--fui-text-muted)" }}>
                    {swatch.cssVar}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <Button variant="primary" size="sm">Primary Action</Button>
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="approve" size="sm">Approve</Button>
              <Button variant="reject" size="sm">Reject</Button>
            </div>

            <Callout tone="warning" title="HSE & Credit Safety Guardrail">
              Destructive and approval semantics remain WCAG-AA contrasted under both themes.
            </Callout>
          </div>
        </section>
      ))}
    </div>
  </DocFrame>
);
