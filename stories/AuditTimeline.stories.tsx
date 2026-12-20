import type { Story } from "@ladle/react";
import { AuditTimeline } from "../src";

export const DecisionsAndRecommendations: Story = () => (
  <div style={{ maxWidth: 680 }}>
    <AuditTimeline
      items={[
        {
          id: "evt-2",
          badgeLabel: "Approved & Released",
          badgeTone: "success",
          subject: "H-2001",
          timestamp: "Dec 19, 2026, 12:04 UTC",
          timestampIso: "2026-12-19T12:04:00Z",
          detail: "Decision by kb (agent suggested Recommend Release)",
        },
        {
          id: "evt-1",
          badgeLabel: "Recommended",
          badgeTone: "info",
          subject: "H-2001",
          timestamp: "Dec 19, 2026, 12:02 UTC",
          timestampIso: "2026-12-19T12:02:00Z",
          detail: "Agent verdict: Recommend Release (92% confidence)",
        },
      ]}
    />
  </div>
);
