import type { Story } from "@ladle/react";
import { Badge } from "../src";

export const Tones: Story = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
    <Badge tone="neutral">Open</Badge>
    <Badge tone="brand">Credit Stage</Badge>
    <Badge tone="info">Awaiting Decision</Badge>
    <Badge tone="success">Recommend Release</Badge>
    <Badge tone="warning">Recommend Escalate</Badge>
    <Badge tone="danger">Recommend Keep Hold</Badge>
  </div>
);

export const MediumSize: Story = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
    <Badge tone="brand" size="md">Canopy / Coral</Badge>
    <Badge tone="success" size="md">Released</Badge>
    <Badge tone="danger" size="md">Rejected (Open)</Badge>
  </div>
);
