import type { Story } from "@ladle/react";
import {
  AppHeader,
  AuditTimeline,
  Badge,
  Button,
  Callout,
  FactGrid,
} from "../src";

export const HoldDeskWorkspace: Story = () => (
  <div className="fui-surface" style={{ overflow: "hidden" }}>
    <AppHeader
      mark="HD"
      title="Hold Desk"
      subtitle="Governed order-to-cash review · Human approval required"
      leftSlot={<Badge tone="brand" size="md">Stage: Credit</Badge>}
      rightSlot={
        <>
          <Badge tone="neutral">LOCAL</Badge>
          <Badge tone="info">Acting as kb</Badge>
        </>
      }
    />

    <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="fui-mono" style={{ fontSize: 12, color: "var(--fui-text-muted)" }}>
            H-2001 · Credit Stage
          </div>
          <h2 style={{ margin: "2px 0 0", fontSize: 20 }}>Order SO-5001</h2>
        </div>
        <Badge tone="info" size="md">Awaiting Decision</Badge>
      </div>

      <FactGrid
        items={[
          { label: "Customer", value: "Northwind Fabrication", sublabel: "C-1001" },
          { label: "Order Amount", value: "$30,000", mono: true, emphasis: true },
          { label: "Age", value: "2d 15h", sublabel: "Dec 17, 2026", mono: true },
          { label: "Agent Verdict", value: "Recommend Release", sublabel: "Confidence 92%" },
        ]}
      />

      <Callout tone="success" title="Agent Rationale">
        No overdue balance and projected exposure 214,000 is within the credit limit 250,000.
      </Callout>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <Button variant="approve">Approve &amp; Release Hold</Button>
        <Button variant="reject">Reject Recommendation</Button>
        <Button variant="secondary">Re-run Recommendation</Button>
      </div>

      <AuditTimeline
        items={[
          {
            id: "1",
            badgeLabel: "Recommended",
            badgeTone: "info",
            subject: "H-2001",
            timestamp: "Dec 19, 2026, 12:02 UTC",
            timestampIso: "2026-12-19T12:02:00Z",
            detail: "Agent verdict: Recommend Release · tools: get_customer_credit, get_order",
          },
        ]}
      />
    </div>
  </div>
);
