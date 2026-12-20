import type { Story } from "@ladle/react";
import { Badge, Button, Callout, THEMES } from "../src";

const SWATCHES = [
  { name: "Canvas", cssVar: "--fui-surface-canvas" },
  { name: "Card", cssVar: "--fui-surface-card" },
  { name: "Subtle", cssVar: "--fui-surface-subtle" },
  { name: "Selected", cssVar: "--fui-surface-selected" },
  { name: "Brand Primary", cssVar: "--fui-brand-primary" },
  { name: "Approve", cssVar: "--fui-status-approve-bg" },
  { name: "Reject", cssVar: "--fui-status-reject-bg" },
  { name: "Warning Tint", cssVar: "--fui-status-warn-tint" },
  { name: "Info Tint", cssVar: "--fui-status-info-tint" },
];

export const SideBySideThemes: Story = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
    {THEMES.map((theme) => (
      <section
        key={theme.id}
        data-theme={theme.id}
        style={{
          background: "var(--fui-surface-canvas)",
          color: "var(--fui-text-primary)",
          border: "1px solid var(--fui-border-subtle)",
          borderRadius: "var(--fui-radius-lg)",
          padding: 18,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 16 }}>{theme.label}</h2>
            <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--fui-text-muted)" }}>
              {theme.description}
            </p>
          </div>
          <Badge tone="brand" size="md">
            {theme.id}
          </Badge>
        </div>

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
              <div style={{ fontSize: 11, fontWeight: 600 }}>{swatch.name}</div>
              <div className="fui-mono" style={{ fontSize: 10, color: "var(--fui-text-muted)" }}>
                {swatch.cssVar}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <Button variant="primary" size="sm">Primary</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <Button variant="approve" size="sm">Approve</Button>
          <Button variant="reject" size="sm">Reject</Button>
        </div>

        <Callout tone="warning" title="Protected safety semantics">
          Approve, Reject, and Warning colors preserve contrast across every theme.
        </Callout>
      </section>
    ))}
  </div>
);
