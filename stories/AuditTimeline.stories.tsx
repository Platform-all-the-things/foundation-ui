import type { Story } from "@ladle/react";
import { AuditTimeline } from "../src";
import { DocFrame } from "./DocFrame";

export const GovernanceAuditTrack: Story = () => (
  <DocFrame
    category="Components / Audit"
    title="AuditTimeline"
    lead="Vertical chronological governance log pairing semantic event nodes with approver identities and ISO timestamps."
  >
    <div className="fui-doc-card">
      <AuditTimeline
        items={[
          {
            id: "evt-3",
            badgeLabel: "Approved & Released",
            badgeTone: "success",
            subject: "H-4101",
            timestamp: "Dec 19, 2026 · 14:22 UTC",
            timestampIso: "2026-12-19T14:22:00Z",
            detail: "Released in ERP by k.brennan · Verified LC-9921 coverage for Rotterdam Europort lifting.",
          },
          {
            id: "evt-2",
            badgeLabel: "Recommended",
            badgeTone: "info",
            subject: "H-4101",
            timestamp: "Dec 19, 2026 · 14:12 UTC",
            timestampIso: "2026-12-19T14:12:00Z",
            detail: "Agent verdict: Recommend Release (94% confidence) · tools: get_customer_credit, get_order",
          },
          {
            id: "evt-1",
            badgeLabel: "Hold Placed",
            badgeTone: "warning",
            subject: "LFT-88210",
            timestamp: "Dec 19, 2026 · 13:55 UTC",
            timestampIso: "2026-12-19T13:55:00Z",
            detail: "Automatic credit exposure check paused gantry clearance for 1,450 MT VLSFO ($842,000).",
          },
        ]}
      />
    </div>
  </DocFrame>
);
