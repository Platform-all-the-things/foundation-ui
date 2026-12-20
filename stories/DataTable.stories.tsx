import { useState } from "react";
import type { Story } from "@ladle/react";
import { Badge, DataTable } from "../src";
import { DocFrame } from "./DocFrame";

interface OrderQueueRow {
  id: string;
  hub: string;
  item: string;
  customer: string;
  quantity: string;
  valueUsd: string;
  status: "Cleared" | "Credit Hold" | "Escalate";
}

const ROWS: OrderQueueRow[] = [
  { id: "SO-5001", hub: "Hub West", item: "Alloy Valve Kit", customer: "Northwind Fabrication", quantity: "145 units", valueUsd: "$30,000", status: "Cleared" },
  { id: "SO-5002", hub: "Hub Central", item: "Industrial Seal Pack", customer: "Tailspin Components", quantity: "80 units", valueUsd: "$18,000", status: "Credit Hold" },
  { id: "SO-5003", hub: "Hub North", item: "Control Manifold", customer: "Woodgrove Hydraulics", quantity: "36 units", valueUsd: "$9,000", status: "Escalate" },
  { id: "SO-5004", hub: "Hub East", item: "Woven Filter Mesh", customer: "Fabrikam Textiles", quantity: "210 units", valueUsd: "$12,000", status: "Cleared" },
];

export const OrderAllocations: Story = () => {
  const [selected, setSelected] = useState(ROWS[1].id);

  return (
    <DocFrame
      category="Components / Data Display"
      title="DataTable"
      lead="High-density operational grid with right-aligned tabular figures, keyboard row selection, and automatic Comfortable / Compact density scaling."
      tag="Keyboard Navigable"
    >
      <DataTable
        caption="Order allocations and credit hold status"
        rows={ROWS}
        rowKey={(r) => r.id}
        selectedKey={selected}
        onSelectRow={(r) => setSelected(r.id)}
        columns={[
          { key: "id", header: "Order ID", mono: true, render: (r) => r.id },
          { key: "hub", header: "Hub", render: (r) => <strong>{r.hub}</strong> },
          { key: "item", header: "Item", render: (r) => r.item },
          { key: "customer", header: "Customer", render: (r) => r.customer },
          { key: "quantity", header: "Quantity", align: "right", mono: true, render: (r) => r.quantity },
          { key: "value", header: "Value", align: "right", mono: true, render: (r) => <strong>{r.valueUsd}</strong> },
          {
            key: "status",
            header: "Status",
            render: (r) => (
              <Badge
                dot
                tone={
                  r.status === "Cleared"
                    ? "success"
                    : r.status === "Credit Hold"
                      ? "danger"
                      : "warning"
                }
              >
                {r.status}
              </Badge>
            ),
          },
        ]}
      />
    </DocFrame>
  );
};
