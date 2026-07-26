import { clsx } from "clsx";
import React from "react";

export type InputFieldProps =
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
    label?: string;
    helperText?: string;
    size?: "regular" | "medium";
    /** Leading icon inside the box */
    icon?: React.ReactNode;
    /** Trailing CTA button label — renders flush to the field's right edge */
    ctaLabel?: string;
    onCtaClick?: () => void;
    containerClassName?: string;
  };

export const InputField = ({
  label,
  helperText,
  size = "regular",
  icon,
  ctaLabel,
  onCtaClick,
  className,
  containerClassName,
  disabled,
  id,
  ...props
}: InputFieldProps) => {
  const heightCls = size === "medium" ? "h-8" : "h-10";
  const inputId = id ?? props.name;

  return (
    <div className={clsx("flex flex-col gap-2 w-[260px]", containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-[16px] leading-[24px] text-[#101010]">
          {label}
        </label>
      )}

      <div
        className={clsx(
          "flex items-center rounded-[4px] border bg-white overflow-hidden",
          heightCls,
          "border-[#616161] focus-within:border-[#74167e]",
          // no right padding when a CTA is attached; otherwise pad right
          ctaLabel ? "pl-3 pr-0" : "px-3 gap-2",
          disabled && "bg-[#f5f5f5] cursor-not-allowed"
        )}
      >
        {icon && <span className="shrink-0 text-[#616161]">{icon}</span>}
        <input
          id={inputId}
          disabled={disabled}
          className={clsx(
            "flex-1 min-w-0 h-full bg-transparent outline-none border-none text-[16px] leading-[24px]",
            "text-[#303030] placeholder:text-[#616161] disabled:cursor-not-allowed",
            className
          )}
          {...props}
        />
        {ctaLabel && (
          <button
            type="button"
            onClick={onCtaClick}
            disabled={disabled}
            className={clsx(
              "shrink-0 h-full px-4 bg-[#74167e] text-white text-[16px] font-medium leading-[24px]",
              "rounded-r-[4px] cursor-pointer hover:bg-[#220c26] disabled:cursor-not-allowed"
            )}
          >
            {ctaLabel}
          </button>
        )}
      </div>

      {helperText && (
        <p className="text-[14px] leading-[20px] text-[#00669d]">{helperText}</p>
      )}
    </div>
  );
};