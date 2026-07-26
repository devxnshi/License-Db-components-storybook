import { clsx } from "clsx";
import React from "react";

export type SearchBarProps =
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "onChange"> & {
    value?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    onClear?: () => void;
    size?: "regular" | "small";
    containerClassName?: string;
  };

const SearchIcon = ({ s }: { s: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="11" cy="11" r="7" stroke="#616161" strokeWidth="1.8" />
    <path d="m20 20-3.5-3.5" stroke="#616161" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const ClearIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M14 6 6 14M6 6l8 8" stroke="#303030" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const SearchBar = ({
  value,
  onChange,
  onSearch,
  onClear,
  size = "regular",
  placeholder = "Search",
  disabled,
  className,
  containerClassName,
  ...props
}: SearchBarProps) => {
  // uncontrolled fallback
  const [internal, setInternal] = React.useState("");
  const current = value ?? internal;
  const setValue = (v: string) => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };

  const heightCls = size === "small" ? "h-8 text-[14px]" : "h-10 text-[16px]";
  const iconSize = size === "small" ? 20 : 24;

  return (
    <div
      className={clsx(
        "flex items-center gap-2 rounded-[4px] border bg-white px-3 w-[260px]",
        heightCls,
        "border-[#616161] focus-within:border-[#74167e]",
        disabled && "bg-[#f5f5f5] cursor-not-allowed opacity-60",
        containerClassName
      )}
    >
      <span className="shrink-0 inline-flex">
        <SearchIcon s={iconSize} />
      </span>

      <input
        type="text"
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSearch?.(current);
        }}
        className={clsx(
          "flex-1 min-w-0 bg-transparent outline-none border-none leading-[24px]",
          "text-[#303030] placeholder:text-[#616161] disabled:cursor-not-allowed",
          className
        )}
        {...props}
      />

      {current && !disabled && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setValue("");
            onClear?.();
          }}
          className="shrink-0 inline-flex cursor-pointer"
        >
          <ClearIcon />
        </button>
      )}
    </div>
  );
};