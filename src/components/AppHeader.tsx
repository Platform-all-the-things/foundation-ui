import type { ReactNode } from "react";

export interface AppHeaderProps {
  mark: string;
  title: string;
  subtitle?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  className?: string;
}

export function AppHeader({
  mark,
  title,
  subtitle,
  leftSlot,
  rightSlot,
  className,
}: AppHeaderProps) {
  const classes = ["fui-header", className].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <div className="fui-header-left">
        <div className="fui-brand">
          <span className="fui-brand-mark" aria-hidden="true">
            {mark}
          </span>
          <div>
            <h1 className="fui-brand-title">{title}</h1>
            {subtitle && <p className="fui-brand-subtitle">{subtitle}</p>}
          </div>
        </div>
        {leftSlot}
      </div>
      {rightSlot && <div className="fui-header-right">{rightSlot}</div>}
    </header>
  );
}
