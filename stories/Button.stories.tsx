import type { Story } from "@ladle/react";
import { Button } from "../src";

export const Variants: Story = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
    <Button variant="primary">Primary Action</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="approve">Approve &amp; Release</Button>
    <Button variant="reject">Reject Recommendation</Button>
    <Button variant="primary" disabled>
      Disabled
    </Button>
  </div>
);

export const Sizes: Story = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
);
