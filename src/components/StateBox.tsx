import type { ReactNode } from "react";

export type StateBoxVariant = "loading" | "empty" | "error";

export interface StateBoxProps {
  variant: StateBoxVariant;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function StateBox({
  variant,
  title,
  description,
  actions,
  className,
}: StateBoxProps) {
  const role = variant === "error" ? "alert" : "status";
  const classes = ["fui-state-box", `fui-state-${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role={role} aria-live={variant === "loading" ? "polite" : undefined}>
      {variant === "loading" && (
        <div className="fui-skeleton-stack" aria-hidden="true">
          <div className="fui-skeleton-bar" />
          <div className="fui-skeleton-bar" />
        </div>
      )}
      <p className="fui-state-title">{title}</p>
      {description && <p className="fui-state-description">{description}</p>}
      {actions && <div className="fui-state-actions">{actions}</div>}
    </div>
  );
}
