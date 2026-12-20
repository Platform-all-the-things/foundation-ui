import type { Story } from "@ladle/react";
import { Badge } from "../src";
import { DocFrame } from "./DocFrame";

export const StatusBadges: Story = () => (
  <DocFrame
    category="Components / Indicators"
    title="Badge"
    lead="High-contrast operational status indicators with optional leading status dots for quick scannability in terminal queues."
  >
    <div className="fui-doc-card">
      <h3 className="fui-doc-card-title">Semantic Tones (with Status Dots)</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        <Badge tone="neutral" dot>Open Hold</Badge>
        <Badge tone="brand" dot>Credit Stage</Badge>
        <Badge tone="info" dot>Awaiting Decision</Badge>
        <Badge tone="success" dot>Recommend Release</Badge>
        <Badge tone="warning" dot>Recommend Escalate</Badge>
        <Badge tone="danger" dot>Recommend Keep Hold</Badge>
      </div>
    </div>

    <div className="fui-doc-card">
      <h3 className="fui-doc-card-title">Medium Size (Header &amp; Detail Context)</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        <Badge tone="brand" size="md">Rotterdam Europort</Badge>
        <Badge tone="success" size="md" dot>Lifting Cleared</Badge>
        <Badge tone="danger" size="md" dot>Rejected · Hold Active</Badge>
      </div>
    </div>
  </DocFrame>
);
