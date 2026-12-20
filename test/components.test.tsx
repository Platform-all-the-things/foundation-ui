import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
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
} from "../src";

describe("foundation-ui primitives", () => {
  it("renders AppHeader with brand mark, title, subtitle, and slots", () => {
    render(
      <AppHeader
        mark="HD"
        title="Downstream Hold Desk"
        subtitle="Human approval required"
        leftSlot={<Badge tone="brand" dot>Credit</Badge>}
        rightSlot={<span>Acting as k.brennan</span>}
      />,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Downstream Hold Desk" })).toBeInTheDocument();
    expect(screen.getByText("Credit")).toBeInTheDocument();
    expect(screen.getByText("Acting as k.brennan")).toBeInTheDocument();
  });

  it("renders Button variants, loading state, and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(
      <Button variant="approve" onClick={onClick}>
        Approve Lifting
      </Button>,
    );

    const btn = screen.getByRole("button", { name: "Approve Lifting" });
    expect(btn).toHaveClass("fui-btn-approve");
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button variant="primary" loading>
        Querying ERP
      </Button>,
    );
    const loadingBtn = screen.getByRole("button", { name: "Querying ERP" });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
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
        Lifting cleared.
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
        description="This releases the terminal lifting in ERP."
        onClose={onClose}
      >
        <p>Hold H-4101</p>
      </Dialog>,
    );

    expect(screen.getByRole("dialog", { name: "Confirm Release" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("supports Tabs switching and DataTable keyboard/click row selection", async () => {
    const user = userEvent.setup();
    const onTabChange = vi.fn();
    const onSelectRow = vi.fn();
    render(
      <div>
        <Tabs
          ariaLabel="Stages"
          activeId="credit"
          onChange={onTabChange}
          items={[
            { id: "credit", label: "Credit", count: 3 },
            { id: "pricing", label: "Pricing", count: 1 },
          ]}
        />
        <DataTable
          caption="Liftings"
          rows={[
            { id: "H-4101", terminal: "Rotterdam Europort" },
            { id: "H-4102", terminal: "Jurong Island" },
          ]}
          rowKey={(r) => r.id}
          selectedKey="H-4101"
          onSelectRow={onSelectRow}
          columns={[
            { key: "id", header: "Hold", mono: true, render: (r) => r.id },
            { key: "terminal", header: "Terminal", render: (r) => r.terminal },
          ]}
        />
      </div>,
    );

    await user.click(screen.getByRole("tab", { name: /Pricing/i }));
    expect(onTabChange).toHaveBeenCalledWith("pricing");

    await user.click(screen.getByText("Jurong Island"));
    expect(onSelectRow).toHaveBeenCalledWith({ id: "H-4102", terminal: "Jurong Island" });
  });

  it("renders FactGrid, StateBox, and interactive AuditTimeline", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <div>
        <FactGrid
          items={[
            {
              label: "Cargo Value",
              value: "$842,000",
              badge: { label: "LC Backed", tone: "success" },
              mono: true,
            },
          ]}
        />
        <StateBox variant="error" title="Offline" description="ERP unreachable" />
        <AuditTimeline
          onSelectSubject={onSelect}
          items={[
            {
              id: "1",
              badgeLabel: "Recommended",
              badgeTone: "info",
              subject: "H-4101",
              timestamp: "Dec 19, 2026",
              detail: "Agent recommended release",
            },
          ]}
        />
      </div>,
    );

    expect(screen.getByText("$842,000")).toBeInTheDocument();
    expect(screen.getByText("LC Backed")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Offline");
    await user.click(screen.getByRole("button", { name: "H-4101" }));
    expect(onSelect).toHaveBeenCalledWith("H-4101");
  });
});
