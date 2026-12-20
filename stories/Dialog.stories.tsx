import { useState } from "react";
import type { Story } from "@ladle/react";
import { Button, Callout, Dialog, FactGrid } from "../src";
import { DocFrame } from "./DocFrame";

export const ReleaseConfirmation: Story = () => {
  const [open, setOpen] = useState(false);

  return (
    <DocFrame
      category="Components / Overlays"
      title="Dialog"
      lead="Accessible confirmation modal with Escape and backdrop dismissal, structured summary body, and protected approval footer."
    >
      <div className="fui-doc-card">
        <p style={{ margin: 0, fontSize: 13, color: "var(--fui-text-secondary)" }}>
          Click below to preview the human-in-the-loop terminal lifting approval confirmation dialog.
        </p>
        <div>
          <Button variant="approve" onClick={() => setOpen(true)}>
            Open Lifting Approval Dialog
          </Button>
        </div>
      </div>

      <Dialog
        open={open}
        title="Confirm Terminal Lifting Release"
        description="Confirming transmits a binding release instruction to the ERP under your verified identity."
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="approve" onClick={() => setOpen(false)}>
              Confirm &amp; Release Lifting
            </Button>
          </>
        }
      >
        <FactGrid
          items={[
            { label: "Hold", value: "H-4101", mono: true },
            { label: "Terminal", value: "Rotterdam Europort" },
            { label: "Cargo Value", value: "$842,000", mono: true, emphasis: true },
            { label: "Approver", value: "k.brennan", mono: true },
          ]}
        />
        <Callout tone="info">
          Identity is forwarded via <code className="fui-mono">x-forwarded-user: k.brennan</code>.
        </Callout>
      </Dialog>
    </DocFrame>
  );
};
