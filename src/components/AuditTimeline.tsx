import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "./Badge";

export interface AuditTimelineItem {
  id: string;
  badgeLabel: string;
  badgeTone: BadgeTone;
  subject: string;
  timestamp: string;
  timestampIso?: string;
  detail: ReactNode;
}

export interface AuditTimelineProps {
  items: AuditTimelineItem[];
  onSelectSubject?: (subject: string) => void;
  emptyMessage?: string;
  className?: string;
}

export function AuditTimeline({
  items,
  onSelectSubject,
  emptyMessage = "No audit events recorded yet.",
  className,
}: AuditTimelineProps) {
  if (items.length === 0) {
    return (
      <p className="fui-timeline-detail" role="status">
        {emptyMessage}
      </p>
    );
  }

  const classes = ["fui-timeline", className].filter(Boolean).join(" ");

  return (
    <ol className={classes}>
      {items.map((item) => (
        <li key={item.id} className="fui-timeline-item">
          <span
            className={`fui-timeline-node fui-timeline-node-${item.badgeTone}`}
            aria-hidden="true"
          />
          <div className="fui-timeline-head">
            <div className="fui-timeline-tags">
              <Badge tone={item.badgeTone} dot>
                {item.badgeLabel}
              </Badge>
              {onSelectSubject ? (
                <button
                  type="button"
                  className="fui-timeline-link fui-mono"
                  onClick={() => onSelectSubject(item.subject)}
                >
                  {item.subject}
                </button>
              ) : (
                <span className="fui-timeline-subject fui-mono">{item.subject}</span>
              )}
            </div>
            <time className="fui-timeline-time fui-mono" dateTime={item.timestampIso}>
              {item.timestamp}
            </time>
          </div>
          <p className="fui-timeline-detail">{item.detail}</p>
        </li>
      ))}
    </ol>
  );
}
