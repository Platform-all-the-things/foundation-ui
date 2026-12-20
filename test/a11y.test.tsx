import { render } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import {
  AppHeader,
  AuditTimeline,
  Badge,
  Button,
  Callout,
  Dialog,
  FactGrid,
  StateBox,
  THEMES,
} from "../src";

describe("accessibility checks across all themes", () => {
  for (const theme of THEMES) {
    it(`has zero axe violations in ${theme.id} theme`, async () => {
      const { container } = render(
        <div data-theme={theme.id}>
          <AppHeader
            mark="HD"
            title="Hold Desk"
            subtitle="Governed order-to-cash review"
            leftSlot={<Badge tone="brand">Credit</Badge>}
            rightSlot={<Badge tone="info">Acting as kb</Badge>}
          />
          <main>
            <FactGrid
              items={[
                { label: "Order", value: "SO-5001", mono: true },
                { label: "Amount", value: "$30,000", mono: true, emphasis: true },
              ]}
            />
            <Callout tone="warning" title="Override notice">
              Approving against keep_hold requires a note.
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
        // jsdom does not compute visual layout colors; color contrast is checked in real browser/Ladle a11y.
        rules: { "color-contrast": { enabled: false } },
      });
      expect(results.violations).toEqual([]);
    });
  }
});
