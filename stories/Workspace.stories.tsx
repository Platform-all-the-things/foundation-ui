import { useState } from "react";
import type { Story } from "@ladle/react";
import {
  AppHeader,
  AuditTimeline,
  Badge,
  Button,
  Callout,
  DataTable,
  Dialog,
  FactGrid,
  Tabs,
} from "../src";
import { DocFrame } from "./DocFrame";

interface OrderHold {
  id: string;
  orderId: string;
  customer: string;
  hub: string;
  product: string;
  units: string;
  valueUsd: string;
  verdict: "release" | "keep_hold" | "escalate";
  rationale: string;
  confidence: string;
}

const ORDER_HOLDS: OrderHold[] = [
  {
    id: "H-2001",
    orderId: "SO-5001",
    customer: "Northwind Fabrication",
    hub: "Hub West",
    product: "Alloy Valve Kit",
    units: "145 units",
    valueUsd: "$30,000",
    verdict: "release",
    rationale:
      "No overdue balance and projected exposure ($214,000) remains within the $250,000 credit limit.",
    confidence: "92%",
  },
  {
    id: "H-2002",
    orderId: "SO-5002",
    customer: "Tailspin Components",
    hub: "Hub Central",
    product: "Industrial Seal Pack",
    units: "80 units",
    valueUsd: "$18,000",
    verdict: "keep_hold",
    rationale:
      "Customer has 2 overdue invoices totalling $87,500 (risk tier D). Keep the hold until payment is received.",
    confidence: "94%",
  },
  {
    id: "H-2003",
    orderId: "SO-5003",
    customer: "Woodgrove Hydraulics",
    hub: "Hub North",
    product: "Control Manifold",
    units: "36 units",
    valueUsd: "$9,000",
    verdict: "escalate",
    rationale:
      "No overdue balance, but projected exposure ($57,000) exceeds the $50,000 credit limit. Escalate to a credit manager.",
    confidence: "86%",
  },
];

const VERDICT_META = {
  release: { label: "Recommend Release", tone: "success" as const },
  keep_hold: { label: "Recommend Keep Hold", tone: "danger" as const },
  escalate: { label: "Recommend Escalate", tone: "warning" as const },
};

export const HoldDeskWireframe: Story = () => {
  const [stage, setStage] = useState("credit");
  const [selectedId, setSelectedId] = useState(ORDER_HOLDS[0].id);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const selected = ORDER_HOLDS.find((item) => item.id === selectedId) ?? ORDER_HOLDS[0];
  const verdict = VERDICT_META[selected.verdict];

  return (
    <DocFrame
      category="Templates / Order-to-Cash"
      title="Hold Desk wireframe"
      lead="Full product wireframe composed exclusively from foundation-ui primitives. Toggle themeA and themeB (or Comfortable / Compact density) in the toolbar above."
      tag="Governed Human-in-the-Loop"
    >
      <div className="fui-surface" style={{ overflow: "hidden" }}>
        <AppHeader
          mark="HD"
          title="Hold Desk"
          subtitle="Governed order-to-cash hold review · Human approval required"
          leftSlot={<Badge tone="brand" size="md" dot>Credit Stage</Badge>}
          rightSlot={
            <>
              <Badge tone="neutral">PRODUCTION</Badge>
              <Badge tone="info" dot>Acting as k.brennan</Badge>
            </>
          }
        />

        <div style={{ padding: "14px 20px 0", borderBottom: "1px solid var(--fui-border-subtle)" }}>
          <Tabs
            variant="underline"
            ariaLabel="Hold desk operational stages"
            activeId={stage}
            onChange={setStage}
            items={[
              { id: "credit", label: "Credit Exposure", count: 3 },
              { id: "pricing", label: "Pricing Review", count: 2 },
              { id: "fulfillment", label: "Fulfillment", count: 1 },
              { id: "compliance", label: "Compliance", count: 0 },
            ]}
          />
        </div>

        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 20 }}>
          <FactGrid
            items={[
              {
                label: "Blocked Order Value",
                value: "$57,000",
                sublabel: "Across 3 open credit holds",
                badge: { label: "3 Holds", tone: "brand" },
                mono: true,
                emphasis: true,
              },
              {
                label: "Units Held",
                value: "261 units",
                sublabel: "3 fictional order lines",
                mono: true,
                emphasis: true,
              },
              {
                label: "Oldest Open Hold",
                value: "14h 20m",
                sublabel: "Hub West dispatch queue",
                badge: { label: "SLA Watch", tone: "warning" },
                mono: true,
                emphasis: true,
              },
              {
                label: "Auto-Release Policy",
                value: "Disabled",
                sublabel: "Named approver required (x-forwarded-user)",
                badge: { label: "Enforced", tone: "success" },
              },
            ]}
          />

          <DataTable
            caption="Blocked order holds"
            rows={ORDER_HOLDS}
            rowKey={(row) => row.id}
            selectedKey={selected.id}
            onSelectRow={(row) => setSelectedId(row.id)}
            columns={[
              { key: "order", header: "Order / Hold", mono: true, render: (r) => `${r.orderId} · ${r.id}` },
              { key: "customer", header: "Customer", render: (r) => <strong>{r.customer}</strong> },
              { key: "hub", header: "Hub", render: (r) => r.hub },
              { key: "product", header: "Item", render: (r) => r.product },
              { key: "units", header: "Quantity", align: "right", mono: true, render: (r) => r.units },
              { key: "value", header: "Order Value", align: "right", mono: true, render: (r) => <strong>{r.valueUsd}</strong> },
              {
                key: "verdict",
                header: "Agent Verdict",
                render: (r) => (
                  <Badge tone={VERDICT_META[r.verdict].tone} dot>
                    {VERDICT_META[r.verdict].label}
                  </Badge>
                ),
              },
            ]}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 16,
              alignItems: "start",
            }}
          >
            <div className="fui-doc-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <div>
                  <div className="fui-mono" style={{ fontSize: 12, color: "var(--fui-text-muted)" }}>
                    {selected.id} · {selected.orderId} · {selected.hub}
                  </div>
                  <h3 style={{ margin: "2px 0 0", fontSize: 17 }}>{selected.customer}</h3>
                </div>
                <Badge tone={verdict.tone} size="md" dot>
                  {verdict.label} · {selected.confidence}
                </Badge>
              </div>

              <Callout
                tone={verdict.tone}
                title="Governed Agent Justification"
                meta="POST /v1/recommend"
              >
                {selected.rationale}
              </Callout>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Button variant="approve" onClick={() => setConfirmOpen(true)}>
                  Approve &amp; Release Hold
                </Button>
                <Button variant="reject">Reject Recommendation</Button>
                <Button variant="secondary">Re-run Credit Check</Button>
              </div>
            </div>

            <div className="fui-doc-card">
              <h3 className="fui-doc-card-title">Hold Audit Trail</h3>
              <AuditTimeline
                items={[
                  {
                    id: "a2",
                    badgeLabel: "Recommended",
                    badgeTone: "info",
                    subject: selected.id,
                    timestamp: "Dec 19, 2026 · 14:12 UTC",
                    timestampIso: "2026-12-19T14:12:00Z",
                    detail: `${verdict.label} (${selected.confidence} confidence) via get_customer_credit, get_order`,
                  },
                  {
                    id: "a1",
                    badgeLabel: "Hold Placed",
                    badgeTone: "warning",
                    subject: selected.orderId,
                    timestamp: "Dec 19, 2026 · 13:55 UTC",
                    timestampIso: "2026-12-19T13:55:00Z",
                    detail: `ERP credit limit check paused order release for ${selected.units} (${selected.valueUsd}).`,
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={confirmOpen}
        title="Confirm Hold Release Approval"
        description="Confirming transmits a binding release instruction to the ERP under your named identity."
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="approve" onClick={() => setConfirmOpen(false)}>
              Confirm &amp; Release Hold
            </Button>
          </>
        }
      >
        <FactGrid
          items={[
            { label: "Hold", value: selected.id, mono: true },
            { label: "Order Value", value: selected.valueUsd, mono: true, emphasis: true },
            { label: "Hub", value: selected.hub },
            { label: "Approver", value: "k.brennan", mono: true },
          ]}
        />
      </Dialog>
    </DocFrame>
  );
};
