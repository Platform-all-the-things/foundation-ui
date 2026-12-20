import type { Story } from "@ladle/react";
import { Callout } from "../src";

export const Tones: Story = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
    <Callout tone="neutral" title="Recommendation rejected — hold remains open" meta="Dec 19, 2026">
      Decided by <strong className="fui-mono">kb</strong> · Note: Awaiting wire confirmation.
    </Callout>
    <Callout tone="info" title="Runtime configuration active">
      Stage and theme are loaded from <code className="fui-mono">/config.json</code> at startup.
    </Callout>
    <Callout tone="success" title="Approved and released in ERP" meta="Dec 19, 2026">
      Hold <span className="fui-mono">H-2001</span> released under identity <strong className="fui-mono">kb</strong>.
    </Callout>
    <Callout tone="warning" title="Override notice">
      The agent recommended Keep Hold. Approving requires an explicit justification note.
    </Callout>
    <Callout tone="danger" title="Approver identity missing">
      Requests without <code className="fui-mono">x-forwarded-user</code> are rejected with HTTP 401.
    </Callout>
  </div>
);
