import type { Story } from "@ladle/react";
import { FactGrid } from "../src";

export const HoldFacts: Story = () => (
  <div style={{ maxWidth: 760 }}>
    <FactGrid
      items={[
        { label: "Customer", value: "Northwind Fabrication", sublabel: "C-1001" },
        { label: "Order Amount", value: "$30,000", mono: true, emphasis: true },
        { label: "Age", value: "2d 15h", sublabel: "Dec 17, 2026, 08:10 UTC", mono: true },
        { label: "Status", value: "Awaiting Decision" },
      ]}
    />
  </div>
);
