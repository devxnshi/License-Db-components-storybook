import { clsx } from "clsx";
import React from "react";
import { Radio, type RadioSize, type LabelPosition } from "./Radio";

export type RadioGroupOption = {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
};

export type RadioGroupProps = {
  name: string;
  options: RadioGroupOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: RadioSize;
  labelPosition?: LabelPosition;
  /** stack vertically (default) or lay out in a row */
  direction?: "vertical" | "horizontal";
  disabled?: boolean;
  className?: string;
};

export const RadioGroup = ({
  name,
  options,
  value,
  defaultValue,
  onChange,
  size = "small",
  labelPosition = "right",
  direction = "vertical",
  disabled,
  className,
}: RadioGroupProps) => {
  // uncontrolled fallback
  const [internal, setInternal] = React.useState(defaultValue);
  const selected = value ?? internal;

  const handle = (v: string) => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };

  return (
    <div
      role="radiogroup"
      className={clsx(
        "flex gap-3",
        direction === "vertical" ? "flex-col" : "flex-row flex-wrap items-center",
        className
      )}
    >
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={name}
          value={opt.value}
          label={opt.label}
          size={size}
          labelPosition={labelPosition}
          disabled={disabled || opt.disabled}
          checked={selected === opt.value}
          onChange={() => handle(opt.value)}
        />
      ))}
    </div>
  );
};