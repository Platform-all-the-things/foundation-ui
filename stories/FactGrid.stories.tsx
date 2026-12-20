import type { Story } from "@ladle/react";
import { FactGrid } from "../src";
import { DocFrame } from "./DocFrame";

export const OperationalMetrics: Story = () => (
  <DocFrame
    category="Components / Metrics"
    title="FactGrid"
    lead="Structured KPI and operational metadata strip with tabular numeric alignment and optional semantic badges."
  >
    <div className="fui-doc-card">
      <FactGrid
        items={[
          {
            label: "Customer",
            value: "Northwind Fabrication",
            sublabel: "C-1001 · Risk Tier B",
            badge: { label: "Within Limit", tone: "success" },
          },
          {
            label: "Order Amount",
            value: "$30,000",
            sublabel: "145 units · Alloy Valve Kit",
            mono: true,
            emphasis: true,
          },
          {
            label: "Hold Age",
            value: "14h 20m",
            sublabel: "Hub West · Queue 2",
            badge: { label: "SLA Watch", tone: "warning" },
            mono: true,
            emphasis: true,
          },
          {
            label: "Projected Utilization",
            value: "85.6%",
            sublabel: "$214,000 / $250,000 limit",
            mono: true,
            emphasis: true,
          },
        ]}
      />
    </div>
  </DocFrame>
);
