import { clsx } from "clsx";
import React from "react";

export type RadioSize = "small" | "medium" | "large";
export type LabelPosition = "right" | "left" | "top" | "bottom";

export type RadioProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & {
  label?: React.ReactNode;
  size?: RadioSize;
  labelPosition?: LabelPosition;
};

const dims: Record<RadioSize, { ring: number; dot: number; text: string }> = {
  small: { ring: 16, dot: 8, text: "text-[14px]" },
  medium: { ring: 18, dot: 9, text: "text-[15px]" },
  large: { ring: 20, dot: 10, text: "text-[16px]" },
};

const flexDir: Record<LabelPosition, string> = {
  right: "flex-row",
  left: "flex-row-reverse",
  top: "flex-col-reverse",
  bottom: "flex-col",
};

export const Radio = ({
  label,
  size = "small",
  labelPosition = "right",
  disabled,
  checked,
  className,
  id,
  ...props
}: RadioProps) => {
  const d = dims[size];
  const inputId = id ?? props.name;

  return (
    <label
      htmlFor={inputId}
      className={clsx(
        "inline-flex items-center gap-2 select-none",
        flexDir[labelPosition],
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      )}
    >
      <span className="relative inline-flex shrink-0" style={{ width: d.ring, height: d.ring }}>
        <input
          id={inputId}
          type="radio"
          disabled={disabled}
          checked={checked}
          className="peer sr-only"
          {...props}
        />
        {/* ring — sibling of input */}
        <span
          aria-hidden
          className="absolute inset-0 box-border rounded-full border-2 border-[#616161] bg-white transition-colors peer-checked:border-[#74167e] peer-disabled:opacity-40"
        />
        {/* dot — also a sibling of input */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#74167e] scale-0 transition-transform peer-checked:scale-100 peer-disabled:opacity-40"
          style={{ width: d.dot, height: d.dot }}
        />
      </span>
      {label != null && (
        <span className={clsx(d.text, "leading-[20px]", disabled ? "text-[#a9a9a9]" : "text-[#101010]")}>
          {label}
        </span>
      )}
    </label>
  );
};