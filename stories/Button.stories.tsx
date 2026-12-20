import type { Story } from "@ladle/react";
import { Button } from "../src";
import { DocFrame } from "./DocFrame";

export const ActionHierarchy: Story = () => (
  <DocFrame
    category="Components / Actions"
    title="Button"
    lead="Clear operational action hierarchy separating primary brand actions from protected governance decisions (Approve / Reject)."
  >
    <div className="fui-doc-card">
      <h3 className="fui-doc-card-title">Variants</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <Button variant="primary">Request Credit Check</Button>
        <Button variant="secondary">Export Audit Log</Button>
        <Button variant="ghost">View Berth Window</Button>
        <Button variant="approve">Approve &amp; Release Lifting</Button>
        <Button variant="reject">Reject Recommendation</Button>
      </div>
    </div>

    <div className="fui-doc-card">
      <h3 className="fui-doc-card-title">States &amp; Sizes</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <Button size="sm">Compact</Button>
        <Button size="md">Default</Button>
        <Button size="lg">Large</Button>
        <Button variant="primary" loading>
          Querying ERP...
        </Button>
        <Button variant="approve" disabled>
          Approval Locked
        </Button>
      </div>
    </div>
  </DocFrame>
);
