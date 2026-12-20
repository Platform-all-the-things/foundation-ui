import { useEffect, useId, type ReactNode } from "react";
import { Button } from "./Button";

export interface DialogProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  disableClose?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}

export function Dialog({
  open,
  title,
  description,
  onClose,
  disableClose = false,
  footer,
  children,
}: DialogProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !disableClose) {
        event.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, disableClose, onClose]);

  if (!open) return null;

  return (
    <div
      className="fui-dialog-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget && !disableClose) {
          onClose();
        }
      }}
    >
      <div
        className="fui-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
      >
        <div className="fui-dialog-header">
          <h2 id={titleId} className="fui-dialog-title">
            {title}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            disabled={disableClose}
            aria-label="Close dialog"
          >
            Close
          </Button>
        </div>

        <div className="fui-dialog-body">
          {description && (
            <p id={descriptionId} className="fui-dialog-description">
              {description}
            </p>
          )}
          {children}
        </div>

        {footer && <div className="fui-dialog-footer">{footer}</div>}
      </div>
    </div>
  );
}
