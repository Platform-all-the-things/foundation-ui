import type { Story } from "@ladle/react";
import { Button, StateBox } from "../src";

export const AllStates: Story = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
    <StateBox
      variant="loading"
      title="Loading credit holds"
      description="Fetching open holds from the backend."
    />
    <StateBox
      variant="empty"
      title="No open holds"
      description="All holds for this stage have been reviewed."
    />
    <StateBox
      variant="error"
      title="Unable to reach backend"
      description="HTTP 502: Upstream ERP service did not respond."
      actions={
        <>
          <Button variant="primary" size="sm">Retry</Button>
          <Button variant="secondary" size="sm">Use Mock API</Button>
        </>
      }
    />
  </div>
);
