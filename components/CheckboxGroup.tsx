import { clsx } from "clsx";
import React from "react";
import { Checkbox, type CheckboxSize, type LabelPosition } from "./Checkbox";

export type CheckboxGroupOption = {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
};

export type CheckboxGroupProps = {
  name: string;
  options: CheckboxGroupOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  size?: CheckboxSize;
  labelPosition?: LabelPosition;
  direction?: "vertical" | "horizontal";
  disabled?: boolean;
  className?: string;
};

export const CheckboxGroup = ({
  name,
  options,
  value,
  defaultValue = [],
  onChange,
  size = "medium",
  labelPosition = "right",
  direction = "vertical",
  disabled,
  className,
}: CheckboxGroupProps) => {
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const selected = value ?? internal;

  const toggle = (v: string, checked: boolean) => {
    const next = checked ? [...selected, v] : selected.filter((x) => x !== v);
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div
      role="group"
      className={clsx(
        "flex gap-3",
        direction === "vertical" ? "flex-col" : "flex-row flex-wrap items-center",
        className
      )}
    >
      {options.map((opt) => (
        <Checkbox
          key={opt.value}
          name={name}
          value={opt.value}
          label={opt.label}
          size={size}
          labelPosition={labelPosition}
          disabled={disabled || opt.disabled}
          checked={selected.includes(opt.value)}
          onChange={(e) => toggle(opt.value, e.target.checked)}
        />
      ))}
    </div>
  );
};