import type { ReactNode } from "react";

export interface FactItem {
  label: string;
  value: ReactNode;
  sublabel?: ReactNode;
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
          <dt className="fui-fact-label">{item.label}</dt>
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
