import type { Story } from "@ladle/react";
import { Callout } from "../src";
import { DocFrame } from "./DocFrame";

export const OperationalCallouts: Story = () => (
  <DocFrame
    category="Components / Feedback"
    title="Callout"
    lead="Structured feedback banners with semantic left rails and automatic ARIA alert/status roles."
  >
    <div className="fui-doc-card">
      <Callout tone="success" title="Lifting cleared in ERP" meta="Dec 19, 2026 · 14:22 UTC">
        Hold <span className="fui-mono">H-4101</span> for Rotterdam Europort released under approver{" "}
        <strong className="fui-mono">k.brennan</strong>.
      </Callout>
      <Callout tone="warning" title="Override justification required">
        The credit agent recommended Keep Hold due to overdue invoices. Approving will release gantry
        loading and requires a written rationale.
      </Callout>
      <Callout tone="danger" title="Missing approver identity header">
        Requests without <code className="fui-mono">x-forwarded-user</code> are rejected with HTTP 401.
      </Callout>
      <Callout tone="info" title="Runtime theme &amp; stage config">
        Operator theme (<code className="fui-mono">bpAlike</code> / <code className="fui-mono">shellAlike</code>)
        is injected from <code className="fui-mono">/config.json</code> at container start.
      </Callout>
      <Callout tone="neutral" title="Recommendation rejected — hold remains active" meta="Dec 19, 2026 · 14:15 UTC">
        Decided by <strong className="fui-mono">k.brennan</strong> · Note: Waiting for SWIFT wire settlement confirmation.
      </Callout>
    </div>
  </DocFrame>
);
