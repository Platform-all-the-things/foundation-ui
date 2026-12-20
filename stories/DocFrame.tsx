import type { ReactNode } from "react";
import { Badge } from "../src";

interface DocFrameProps {
  category: string;
  title: string;
  lead: string;
  tag?: string;
  children: ReactNode;
}

export function DocFrame({ category, title, lead, tag, children }: DocFrameProps) {
  return (
    <div className="fui-doc-page">
      <div className="fui-doc-header">
        <div>
          <div className="fui-doc-eyebrow">{category}</div>
          <h2 className="fui-doc-title">{title}</h2>
          <p className="fui-doc-lead">{lead}</p>
        </div>
        {tag && (
          <Badge tone="brand" size="md">
            {tag}
          </Badge>
        )}
      </div>
      {children}
    </div>
  );
}
