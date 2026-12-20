export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  variant?: "segmented" | "underline";
  className?: string;
}

export function Tabs({
  items,
  activeId,
  onChange,
  ariaLabel,
  variant = "segmented",
  className,
}: TabsProps) {
  const classes = [
    "fui-tabs",
    variant === "underline" ? "fui-tabs-underline" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={item.disabled}
            className={`fui-tab ${active ? "is-active" : ""}`}
            onClick={() => onChange(item.id)}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span className="fui-tab-count">{item.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
