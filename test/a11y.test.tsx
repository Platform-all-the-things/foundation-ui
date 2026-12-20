import { render } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import {
  AppHeader,
  AuditTimeline,
  Badge,
  Button,
  Callout,
  DataTable,
  Dialog,
  FactGrid,
  StateBox,
  Tabs,
  THEMES,
} from "../src";

describe("accessibility checks across all themes", () => {
  for (const theme of THEMES) {
    it(`has zero axe violations in ${theme.id}`, async () => {
      const { container } = render(
        <div data-theme={theme.id}>
          <AppHeader
            mark="HD"
            title="Hold Desk"
            subtitle="Governed order-to-cash review"
            leftSlot={<Badge tone="brand" dot>Credit</Badge>}
            rightSlot={<Badge tone="info" dot>Acting as k.brennan</Badge>}
          />
          <main>
            <Tabs
              ariaLabel="Hold stages"
              activeId="credit"
              onChange={() => {}}
              items={[
                { id: "credit", label: "Credit", count: 2 },
                { id: "pricing", label: "Pricing", count: 1 },
              ]}
            />
            <FactGrid
              items={[
                { label: "Order", value: "SO-5001", mono: true },
                { label: "Order Value", value: "$30,000", mono: true, emphasis: true },
              ]}
            />
            <DataTable
              caption="Blocked order holds"
              rows={[{ id: "H-2001", hub: "Hub West", value: "$30,000" }]}
              rowKey={(r) => r.id}
              selectedKey="H-2001"
              onSelectRow={() => {}}
              columns={[
                { key: "id", header: "Hold", mono: true, render: (r) => r.id },
                { key: "hub", header: "Hub", render: (r) => r.hub },
                { key: "value", header: "Value", align: "right", mono: true, render: (r) => r.value },
              ]}
            />
            <Callout tone="warning" title="Override notice">
              Approving against keep_hold requires a written note.
            </Callout>
            <div>
              <Button variant="approve">Approve</Button>
              <Button variant="reject">Reject</Button>
            </div>
            <StateBox variant="empty" title="No pending alerts" description="Queue is clear." />
            <AuditTimeline
              items={[
                {
                  id: "evt-1",
                  badgeLabel: "Recommended",
                  badgeTone: "info",
                  subject: "H-2001",
                  timestamp: "Dec 19, 2026",
                  detail: "Agent verdict: Recommend Release",
                },
              ]}
            />
            <Dialog open title="Confirm Action" description="Review before confirming." onClose={() => {}}>
              <p>Hold H-2001</p>
            </Dialog>
          </main>
        </div>,
      );

      const results = await axe.run(container, {
        rules: { "color-contrast": { enabled: false } },
      });
      expect(results.violations).toEqual([]);
    });
  }
});
