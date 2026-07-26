import { clsx } from "clsx";
import React from "react";

export type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  helperText?: string;
  /** Optional action rendered below the field (e.g. a Button) */
  cta?: React.ReactNode;
  containerClassName?: string;
};

export const TextArea = ({
  label,
  helperText,
  cta,
  className,
  containerClassName,
  disabled,
  id,
  rows = 3,
  ...props
}: TextAreaProps) => {
  const fieldId = id ?? props.name;

  return (
    <div className={clsx("flex flex-col gap-2 w-[360px]", containerClassName)}>
      {label && (
        <label htmlFor={fieldId} className="text-[14px] leading-[20px] text-[#101010]">
          {label}
        </label>
      )}

      <div className="flex flex-col gap-1 w-full">
        <textarea
          id={fieldId}
          rows={rows}
          disabled={disabled}
          className={clsx(
            "w-full rounded-[4px] border bg-white px-3 py-2 text-[14px] leading-[20px] resize-y min-h-10",
            "border-[#616161] text-[#303030] placeholder:text-[#616161]",
            "outline-none focus:border-[#74167e]",
            "disabled:bg-[#f5f5f5] disabled:text-[#616161] disabled:cursor-not-allowed disabled:resize-none",
            className
          )}
          {...props}
        />

        {helperText && (
          <p className="text-[12px] leading-[16px] text-[#00669d]">{helperText}</p>
        )}
      </div>

      {cta && <div>{cta}</div>}
    </div>
  );
};