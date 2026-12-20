import { useState } from "react";
import type { Story } from "@ladle/react";
import { Tabs } from "../src";
import { DocFrame } from "./DocFrame";

const STAGE_ITEMS = [
  { id: "credit", label: "Credit Exposure", count: 5 },
  { id: "pricing", label: "Platts Pricing", count: 2 },
  { id: "supply", label: "Terminal Supply", count: 3 },
  { id: "compliance", label: "Trade Sanctions", count: 0 },
];

export const OperationalStages: Story = () => {
  const [segmented, setSegmented] = useState("credit");
  const [underline, setUnderline] = useState("pricing");

  return (
    <DocFrame
      category="Components / Navigation"
      title="Tabs"
      lead="Segmented pill tabs for in-panel view switches and underline tabs for primary multi-stage operational workflows."
    >
      <div className="fui-doc-card">
        <h3 className="fui-doc-card-title">Segmented Variant</h3>
        <div>
          <Tabs
            variant="segmented"
            ariaLabel="Segmented operational stages"
            items={STAGE_ITEMS}
            activeId={segmented}
            onChange={setSegmented}
          />
        </div>
      </div>

      <div className="fui-doc-card">
        <h3 className="fui-doc-card-title">Underline Variant</h3>
        <Tabs
          variant="underline"
          ariaLabel="Underline operational stages"
          items={STAGE_ITEMS}
          activeId={underline}
          onChange={setUnderline}
        />
      </div>
    </DocFrame>
  );
};
