import type { HTMLAttributes } from "react";

export type BadgeTone = "neutral" | "brand" | "info" | "success" | "warning" | "danger";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  dot?: boolean;
}

export function Badge({
  tone = "neutral",
  size = "sm",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  const sizeClass = size === "md" ? "fui-badge-md" : "";
  const classes = ["fui-badge", `fui-badge-${tone}`, sizeClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...props}>
      {dot && <span className="fui-badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
