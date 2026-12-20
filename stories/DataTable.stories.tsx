import { useState } from "react";
import type { Story } from "@ladle/react";
import { Badge, DataTable } from "../src";
import { DocFrame } from "./DocFrame";

interface TerminalAllocation {
  id: string;
  terminal: string;
  grade: string;
  vessel: string;
  volumeBbl: string;
  exposureUsd: string;
  status: "Cleared" | "Credit Hold" | "Escalate";
}

const ROWS: TerminalAllocation[] = [
  { id: "TRM-101", terminal: "Rotterdam Europort", grade: "VLSFO 0.5%", vessel: "MV North Star", volumeBbl: "9,200 bbl", exposureUsd: "$842,000", status: "Cleared" },
  { id: "TRM-102", terminal: "Jurong Island Jetty 4", grade: "Marine Gasoil", vessel: "MT Pacific Crest", volumeBbl: "4,650 bbl", exposureUsd: "$496,000", status: "Credit Hold" },
  { id: "TRM-103", terminal: "Houston Ship Channel", grade: "Jet A-1", vessel: "Pipeline Batch 44", volumeBbl: "16,800 bbl", exposureUsd: "$1,680,000", status: "Escalate" },
  { id: "TRM-104", terminal: "Fujairah Anchorage", grade: "HSFO 3.5%", vessel: "MT Horizon Bay", volumeBbl: "11,400 bbl", exposureUsd: "$710,000", status: "Cleared" },
];

export const TerminalAllocations: Story = () => {
  const [selected, setSelected] = useState(ROWS[1].id);

  return (
    <DocFrame
      category="Components / Data Display"
      title="DataTable"
      lead="High-density operational grid with right-aligned tabular figures, keyboard row selection, and automatic Comfortable / Compact density scaling."
      tag="Keyboard Navigable"
    >
      <DataTable
        caption="Terminal fuel allocations and credit hold status"
        rows={ROWS}
        rowKey={(r) => r.id}
        selectedKey={selected}
        onSelectRow={(r) => setSelected(r.id)}
        columns={[
          { key: "id", header: "Allocation ID", mono: true, render: (r) => r.id },
          { key: "terminal", header: "Terminal", render: (r) => <strong>{r.terminal}</strong> },
          { key: "grade", header: "Product Grade", render: (r) => r.grade },
          { key: "vessel", header: "Vessel / Batch", render: (r) => r.vessel },
          { key: "volume", header: "Volume", align: "right", mono: true, render: (r) => r.volumeBbl },
          { key: "exposure", header: "Exposure", align: "right", mono: true, render: (r) => <strong>{r.exposureUsd}</strong> },
          {
            key: "status",
            header: "Clearance",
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
