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
            label: "Counterparty",
            value: "Northwind Marine Bunkers",
            sublabel: "C-1001 · Risk Tier B",
            badge: { label: "LC Backed", tone: "success" },
          },
          {
            label: "Cargo Exposure",
            value: "$842,000",
            sublabel: "1,450 MT VLSFO 0.5%",
            mono: true,
            emphasis: true,
          },
          {
            label: "Berth Laycan",
            value: "14h 20m",
            sublabel: "Rotterdam Europort · Jetty 2",
            badge: { label: "SLA Watch", tone: "warning" },
            mono: true,
            emphasis: true,
          },
          {
            label: "Projected Utilization",
            value: "86.4%",
            sublabel: "$2.16M / $2.50M facility",
            mono: true,
            emphasis: true,
          },
        ]}
      />
    </div>
  </DocFrame>
);
