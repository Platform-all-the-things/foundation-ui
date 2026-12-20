import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  AppHeader,
  AuditTimeline,
  Badge,
  Button,
  Callout,
  Dialog,
  FactGrid,
  StateBox,
} from "../src";

describe("foundation-ui primitives", () => {
  it("renders AppHeader with brand mark, title, subtitle, and slots", () => {
    render(
      <AppHeader
        mark="HD"
        title="Hold Desk"
        subtitle="Human approval required"
        leftSlot={<Badge tone="brand">Credit</Badge>}
        rightSlot={<span>Acting as kb</span>}
      />,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Hold Desk" })).toBeInTheDocument();
    expect(screen.getByText("Credit")).toBeInTheDocument();
    expect(screen.getByText("Acting as kb")).toBeInTheDocument();
  });

  it("renders Button variants and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button variant="approve" onClick={onClick}>
        Approve Hold
      </Button>,
    );

    const btn = screen.getByRole("button", { name: "Approve Hold" });
    expect(btn).toHaveClass("fui-btn-approve");
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("assigns alert role to danger/warning Callouts and status role to success/info", () => {
    const { rerender } = render(
      <Callout tone="warning" title="Override">
        Requires justification.
      </Callout>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Override");

    rerender(
      <Callout tone="success" title="Released">
        Hold cleared.
      </Callout>,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Released");
  });

  it("supports keyboard Escape and close button on Dialog", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Dialog
        open
        title="Confirm Release"
        description="This releases the hold in ERP."
        onClose={onClose}
      >
        <p>Hold H-2001</p>
      </Dialog>,
    );

    expect(screen.getByRole("dialog", { name: "Confirm Release" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("renders FactGrid, StateBox, and interactive AuditTimeline", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <div>
        <FactGrid items={[{ label: "Amount", value: "$30,000", mono: true }]} />
        <StateBox variant="error" title="Offline" description="Backend unreachable" />
        <AuditTimeline
          onSelectSubject={onSelect}
          items={[
            {
              id: "1",
              badgeLabel: "Recommended",
              badgeTone: "info",
              subject: "H-2001",
              timestamp: "Dec 19, 2026",
              detail: "Agent recommended release",
            },
          ]}
        />
      </div>,
    );

    expect(screen.getByText("$30,000")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Offline");
    await user.click(screen.getByRole("button", { name: "H-2001" }));
    expect(onSelect).toHaveBeenCalledWith("H-2001");
  });
});
