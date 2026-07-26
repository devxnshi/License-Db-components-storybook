import { clsx } from "clsx";
import React from "react";

export type ChipVariant = "primary" | "secondary" | "notInteractive";

export type ChipProps = {
  children: React.ReactNode;
  variant?: ChipVariant;
  size?: "regular" | "small";
  /** Active/selected styling (e.g. an applied filter) */
  selected?: boolean;
  /** Show a dismiss (✕) button — only for primary/secondary */
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
};

const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
    <path
      d="M9 3 3 9M3 3l6 6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const Chip = ({
  children,
  variant = "primary",
  size = "regular",
  selected = false,
  onRemove,
  onClick,
  className,
}: ChipProps) => {
  const sizing =
    size === "small"
      ? "px-1 py-0.5 text-[12px] leading-[16px] gap-1"
      : "px-2 py-1 text-[14px] leading-[20px] gap-1";

  const base =
    "inline-flex items-center justify-center rounded-[4px] text-[#101010] whitespace-nowrap";

  const variantCls = {
    primary: clsx(
      "cursor-pointer",
      selected ? "bg-[#fae2ff]" : "bg-[#ededed] hover:bg-[#ededed]"
    ),
    secondary: clsx(
      "cursor-pointer bg-white border",
      selected ? "border-[#74167e]" : "border-[#616161]"
    ),
    notInteractive: "bg-white border border-[#e1e1e1]",
  }[variant];

  const showClose = variant !== "notInteractive" && onRemove;

  return (
    <span className={clsx(base, sizing, variantCls, className)} onClick={onClick}>
      <span>{children}</span>
      {showClose && (
        <button
          type="button"
          aria-label="Remove"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="inline-flex shrink-0 cursor-pointer text-[#101010]"
        >
          <CloseIcon />
        </button>
      )}
    </span>
  );
};