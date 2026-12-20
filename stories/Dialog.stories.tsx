import { useState } from "react";
import type { Story } from "@ladle/react";
import { Button, Callout, Dialog, FactGrid } from "../src";

export const ConfirmationModal: Story = () => {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <Button variant="approve" onClick={() => setOpen(true)}>
        Open Approval Confirmation
      </Button>
      <Dialog
        open={open}
        title="Confirm Hold Release Approval"
        description="Confirming sends a release instruction to the ERP under your identity."
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="approve" onClick={() => setOpen(false)}>
              Confirm &amp; Release Hold
            </Button>
          </>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <FactGrid
            items={[
              { label: "Hold", value: "H-2001", mono: true },
              { label: "Order", value: "SO-5001", mono: true },
              { label: "Amount", value: "$30,000", mono: true, emphasis: true },
              { label: "Approver", value: "kb", mono: true },
            ]}
          />
          <Callout tone="info">
            Approver identity is sent via <code className="fui-mono">x-forwarded-user</code>.
          </Callout>
        </div>
      </Dialog>
    </div>
  );
};
