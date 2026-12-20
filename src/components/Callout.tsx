import type { HTMLAttributes, ReactNode } from "react";

export type CalloutTone = "neutral" | "info" | "success" | "warning" | "danger";

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: CalloutTone;
  title?: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
}

export function Callout({
  tone = "neutral",
  title,
  meta,
  role,
  className,
  children,
  ...props
}: CalloutProps) {
  const computedRole =
    role ?? (tone === "danger" || tone === "warning" ? "alert" : "status");
  const classes = ["fui-callout", `fui-callout-${tone}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role={computedRole} {...props}>
      {(title || meta) && (
        <div className="fui-callout-header">
          {title && <span className="fui-callout-title">{title}</span>}
          {meta && <span className="fui-callout-meta fui-mono">{meta}</span>}
        </div>
      )}
      <div className="fui-callout-body">{children}</div>
    </div>
  );
}
