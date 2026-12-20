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

interface LiftingHold {
  id: string;
  orderId: string;
  counterparty: string;
  terminal: string;
  product: string;
  volumeMt: string;
  valueUsd: string;
  verdict: "release" | "keep_hold" | "escalate";
  rationale: string;
  confidence: string;
}

const LIFTING_HOLDS: LiftingHold[] = [
  {
    id: "H-4101",
    orderId: "LFT-88210",
    counterparty: "Northwind Marine Bunkers",
    terminal: "Rotterdam Europort",
    product: "VLSFO 0.5% Marine Fuel",
    volumeMt: "1,450 MT",
    valueUsd: "$842,000",
    verdict: "release",
    rationale:
      "Letter of credit LC-9921 covers 100% of cargo value; zero overdue invoices and projected exposure remains within facility ceiling.",
    confidence: "94%",
  },
  {
    id: "H-4102",
    orderId: "LFT-88214",
    counterparty: "Contoso Offshore Logistics",
    terminal: "Jurong Island Jetty 4",
    product: "Marine Gasoil (MGO)",
    volumeMt: "620 MT",
    valueUsd: "$496,000",
    verdict: "keep_hold",
    rationale:
      "Two settled invoices are 18 days overdue ($214,000) and counterparty risk tier is D. Hold terminal gantry clearance until wire settlement.",
    confidence: "96%",
  },
  {
    id: "H-4103",
    orderId: "LFT-88219",
    counterparty: "Fabrikam Aviation Fuels",
    terminal: "Houston Ship Channel",
    product: "Jet A-1 Aviation",
    volumeMt: "2,100 MT",
    valueUsd: "$1,680,000",
    verdict: "escalate",
    rationale:
      "No overdue balance, but seasonal lifting pushes total exposure $180,000 above standing credit line. Escalate to Regional Credit Officer.",
    confidence: "87%",
  },
];

const VERDICT_META = {
  release: { label: "Recommend Release", tone: "success" as const },
  keep_hold: { label: "Recommend Keep Hold", tone: "danger" as const },
  escalate: { label: "Recommend Escalate", tone: "warning" as const },
};

export const HoldDeskWorkspace: Story = () => {
  const [stage, setStage] = useState("credit");
  const [selectedId, setSelectedId] = useState(LIFTING_HOLDS[0].id);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const selected = LIFTING_HOLDS.find((item) => item.id === selectedId) ?? LIFTING_HOLDS[0];
  const verdict = VERDICT_META[selected.verdict];

  return (
    <DocFrame
      category="Templates / Downstream Operations"
      title="Downstream Credit & Terminal Hold Desk"
      lead="Full product template composed exclusively from foundation-ui primitives. Toggle bpAlike and shellAlike (or Comfortable / Compact density) in the toolbar above."
      tag="Governed Human-in-the-Loop"
    >
      <div className="fui-surface" style={{ overflow: "hidden" }}>
        <AppHeader
          mark="HD"
          title="Downstream Hold Desk"
          subtitle="Governed order-to-cash & terminal lifting clearance · Human approval required"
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
              { id: "pricing", label: "Platts Pricing", count: 2 },
              { id: "supply", label: "Terminal Supply", count: 1 },
              { id: "compliance", label: "Trade Sanctions", count: 0 },
            ]}
          />
        </div>

        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 20 }}>
          <FactGrid
            items={[
              {
                label: "Blocked Cargo Value",
                value: "$3,018,000",
                sublabel: "Across 3 open terminal liftings",
                badge: { label: "3 Holds", tone: "brand" },
                mono: true,
                emphasis: true,
              },
              {
                label: "Total Volume Held",
                value: "4,170 MT",
                sublabel: "VLSFO, MGO & Jet A-1",
                mono: true,
                emphasis: true,
              },
              {
                label: "Oldest Laycan Risk",
                value: "14h 20m",
                sublabel: "Rotterdam Europort berth window",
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
            caption="Blocked downstream fuel lifting holds"
            rows={LIFTING_HOLDS}
            rowKey={(row) => row.id}
            selectedKey={selected.id}
            onSelectRow={(row) => setSelectedId(row.id)}
            columns={[
              { key: "order", header: "Lifting / Hold", mono: true, render: (r) => `${r.orderId} · ${r.id}` },
              { key: "counterparty", header: "Counterparty", render: (r) => <strong>{r.counterparty}</strong> },
              { key: "terminal", header: "Terminal", render: (r) => r.terminal },
              { key: "product", header: "Grade", render: (r) => r.product },
              { key: "volume", header: "Volume", align: "right", mono: true, render: (r) => r.volumeMt },
              { key: "value", header: "Cargo Value", align: "right", mono: true, render: (r) => <strong>{r.valueUsd}</strong> },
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
                    {selected.id} · {selected.orderId} · {selected.terminal}
                  </div>
                  <h3 style={{ margin: "2px 0 0", fontSize: 17 }}>{selected.counterparty}</h3>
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
                  Approve &amp; Release Lifting
                </Button>
                <Button variant="reject">Reject Recommendation</Button>
                <Button variant="secondary">Re-run Credit Check</Button>
              </div>
            </div>

            <div className="fui-doc-card">
              <h3 className="fui-doc-card-title">Lifting Audit Trail</h3>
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
                    detail: `ERP credit exposure gate triggered for ${selected.volumeMt} (${selected.valueUsd}).`,
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={confirmOpen}
        title="Confirm Terminal Lifting Release"
        description="Confirming transmits a binding release instruction to the ERP under your named identity."
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="approve" onClick={() => setConfirmOpen(false)}>
              Confirm &amp; Release Lifting
            </Button>
          </>
        }
      >
        <FactGrid
          items={[
            { label: "Hold", value: selected.id, mono: true },
            { label: "Cargo Value", value: selected.valueUsd, mono: true, emphasis: true },
            { label: "Terminal", value: selected.terminal },
            { label: "Approver", value: "k.brennan", mono: true },
          ]}
        />
      </Dialog>
    </DocFrame>
  );
};
