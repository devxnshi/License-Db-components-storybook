import { clsx } from "clsx";
import React from "react";
import { Button } from "./Button";
import { AlertButton } from "./AlertButton";

const WarningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#af4f00" aria-hidden>
    <path d="M1 21h22L12 2 1 21Zm12-3h-2v-2h2v2Zm0-4h-2v-4h2v4Z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M14 4 4 14M4 4l10 10" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  destructive?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  onConfirm?: () => void;
  hideFooter?: boolean;
  /** true = cover the viewport (fixed). false = fill nearest positioned parent (for Storybook/embedding). */
  fullscreen?: boolean;
  className?: string;
};

export const Dialog = ({
  open,
  onClose,
  title,
  description,
  children,
  destructive = false,
  cancelLabel = "Cancel",
  confirmLabel,
  onConfirm,
  hideFooter = false,
  fullscreen = true,
  className,
}: DialogProps) => {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={clsx(
        fullscreen ? "fixed" : "absolute",
        "inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      )}
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={clsx(
          "relative w-[600px] max-w-full rounded-[4px] border border-[#cecece] bg-white p-8",
          "flex flex-col gap-6 shadow-[0px_4px_6px_rgba(0,0,0,0.09)]",
          className
        )}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex size-6 items-center justify-center cursor-pointer"
        >
          <CloseIcon />
        </button>

        <div className="flex items-center gap-4 pr-6">
          {destructive && (
            <span className="flex items-center justify-center rounded-[4px] bg-[#fff3e0] px-2 py-1.5 shrink-0">
              <WarningIcon />
            </span>
          )}
          <h3 className="flex-1 text-[20px] leading-[24px] font-semibold text-[#1e1e1e]">
            {title}
          </h3>
        </div>

        {children ?? (
          description && (
            <p className="text-[16px] leading-[24px] text-[#1e1e1e]">{description}</p>
          )
        )}

        {!hideFooter && (
          <div className="flex items-center justify-end gap-4 w-full">
            <Button variant="secondary" size="regular" widthType="flexible" onClick={onClose}>
              {cancelLabel}
            </Button>
            {destructive ? (
              <AlertButton type="error" buttonStyle="primary" size="regular" onClick={onConfirm}>
                {confirmLabel ?? "Delete"}
              </AlertButton>
            ) : (
              <Button variant="primary" size="regular" widthType="flexible" onClick={onConfirm}>
                {confirmLabel ?? "Confirm"}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};