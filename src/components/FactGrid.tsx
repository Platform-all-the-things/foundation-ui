import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "./Badge";

export interface FactItem {
  label: string;
  value: ReactNode;
  sublabel?: ReactNode;
  badge?: { label: string; tone?: BadgeTone };
  mono?: boolean;
  emphasis?: boolean;
}

export interface FactGridProps {
  items: FactItem[];
  className?: string;
}

export function FactGrid({ items, className }: FactGridProps) {
  const classes = ["fui-fact-grid", className].filter(Boolean).join(" ");

  return (
    <dl className={classes}>
      {items.map((item) => (
        <div key={item.label} className="fui-fact-card">
          <dt className="fui-fact-top">
            <span className="fui-fact-label">{item.label}</span>
            {item.badge && (
              <Badge tone={item.badge.tone ?? "neutral"}>{item.badge.label}</Badge>
            )}
          </dt>
          <dd className="fui-fact-value">
            <span
              className={[
                item.mono ? "fui-mono" : "",
                item.emphasis ? "fui-fact-emphasis" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {item.value}
            </span>
            {item.sublabel && (
              <span className={`fui-fact-sub ${item.mono ? "fui-mono" : ""}`}>
                {item.sublabel}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
