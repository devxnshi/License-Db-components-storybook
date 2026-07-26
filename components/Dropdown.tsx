import { clsx } from "clsx";
import React from "react";

export type DropdownOption = { label: string; value: string };

export type DropdownProps =
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
    label?: string;
    helperText?: string;
    size?: "regular" | "medium";
    options: DropdownOption[];
    placeholder?: string;
    containerClassName?: string;
  };

const Chevron = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M5 8l5 5 5-5" stroke="#616161" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Dropdown = ({
  label,
  helperText,
  size = "regular",
  options,
  placeholder = "Select…",
  className,
  containerClassName,
  disabled,
  id,
  ...props
}: DropdownProps) => {
  const heightCls = size === "medium" ? "h-8" : "h-10";
  const selectId = id ?? props.name;

  return (
    <div className={clsx("flex flex-col gap-2 w-[260px]", containerClassName)}>
      {label && (
        <label htmlFor={selectId} className="text-[16px] leading-[24px] text-[#101010]">
          {label}
        </label>
      )}

      <div
        className={clsx(
          "relative flex items-center rounded-[4px] border bg-white pl-3 pr-2",
          heightCls,
          "border-[#616161] focus-within:border-[#74167e]",
          disabled && "bg-[#f5f5f5] cursor-not-allowed"
        )}
      >
        <select
          id={selectId}
          disabled={disabled}
          defaultValue=""
          className={clsx(
            "flex-1 min-w-0 appearance-none bg-transparent outline-none border-none",
            "text-[16px] leading-[24px] text-[#303030] disabled:cursor-not-allowed pr-6 cursor-pointer",
            className
          )}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-2">
          <Chevron />
        </span>
      </div>

      {helperText && (
        <p className="text-[14px] leading-[20px] text-[#00669d]">{helperText}</p>
      )}
    </div>
  );
};