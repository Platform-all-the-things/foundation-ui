import type { Story } from "@ladle/react";
import { Button, StateBox } from "../src";
import { DocFrame } from "./DocFrame";

export const QueueStates: Story = () => (
  <DocFrame
    category="Components / Feedback"
    title="StateBox"
    lead="Consistent loading, empty, and outage recovery states for operational queues and detail panels."
  >
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
      <StateBox
        variant="loading"
        title="Syncing terminal holds"
        description="Retrieving open credit liftings from Hold Desk backend."
      />
      <StateBox
        variant="empty"
        title="All credit holds cleared"
        description="No pending downstream liftings require human review at this stage."
      />
      <StateBox
        variant="error"
        title="ERP gateway unavailable"
        description="HTTP 502: Upstream terminal ERP did not respond within timeout."
        actions={
          <>
            <Button variant="primary" size="sm">Retry</Button>
            <Button variant="secondary" size="sm">Switch to Mock API</Button>
          </>
        }
      />
    </div>
  </DocFrame>
);
