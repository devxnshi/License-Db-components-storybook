import { clsx } from "clsx";
import React from "react";

export type CheckboxSize = "small" | "medium" | "large";
export type LabelPosition = "right" | "left" | "top" | "bottom";

export type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & {
  label?: React.ReactNode;
  size?: CheckboxSize;
  labelPosition?: LabelPosition;
};

// exact Figma box sizes + matching label size
const dims: Record<CheckboxSize, { box: number; text: string }> = {
  small: { box: 16, text: "text-[14px] leading-[20px]" },
  medium: { box: 18, text: "text-[16px] leading-[24px]" },
  large: { box: 20, text: "text-[16px] leading-[24px]" },
};

const flexDir: Record<LabelPosition, string> = {
  right: "flex-row",
  left: "flex-row-reverse",
  top: "flex-col-reverse",
  bottom: "flex-col",
};

/** The whole checkbox as one vector, drawn on an 18-unit grid. */
const CheckboxGraphic = ({ box, checked }: { box: number; checked: boolean }) => (
  <svg width={box} height={box} viewBox="0 0 18 18" fill="none" aria-hidden className="block shrink-0">
    {checked ? (
      <>
        <rect x="0" y="0" width="18" height="18" rx="3" fill="#74167e" />
        <path
          d="M4.5 9.3 7.2 12 13.5 5.7"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ) : (
      <rect x="0.75" y="0.75" width="16.5" height="16.5" rx="2.5" fill="#ffffff" stroke="#616161" strokeWidth="1.5" />
    )}
  </svg>
);

export const Checkbox = ({
  label,
  size = "medium",
  labelPosition = "right",
  disabled,
  checked,
  defaultChecked,
  onChange,
  className,
  id,
  ...props
}: CheckboxProps) => {
  const d = dims[size];
  const inputId = id ?? props.name;

  // support both controlled and uncontrolled use
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const isChecked = isControlled ? !!checked : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternal(e.target.checked);
    onChange?.(e);
  };

  return (
    <label
      htmlFor={inputId}
      className={clsx(
        "inline-flex items-center gap-2 select-none",
        flexDir[labelPosition],
        disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"
      )}
    >
      <input
        id={inputId}
        type="checkbox"
        disabled={disabled}
        checked={isChecked}
        onChange={handleChange}
        className="sr-only"
        {...props}
      />
      <CheckboxGraphic box={d.box} checked={isChecked} />
      {label != null && (
        <span className={clsx(d.text, disabled ? "text-[#a9a9a9]" : "text-[#101010]")}>{label}</span>
      )}
    </label>
  );
};