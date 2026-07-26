import { clsx } from "clsx";
import React from "react";

export type TabItem = {
  label: React.ReactNode;
  content?: React.ReactNode;
  disabled?: boolean;
};

export type TabsProps = {
  tabs: TabItem[];
  size?: "regular" | "small";
  /** controlled active index */
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  className?: string;
};

export const Tabs = ({
  tabs,
  size = "regular",
  value,
  defaultValue = 0,
  onChange,
  className,
}: TabsProps) => {
  const [internal, setInternal] = React.useState(defaultValue);
  const active = value ?? internal;

  const select = (i: number) => {
    if (tabs[i]?.disabled) return;
    if (value === undefined) setInternal(i);
    onChange?.(i);
  };

  const pad = size === "small" ? "p-1" : "px-1 py-2";

  return (
    <div className={className}>
      {/* Tab row on a full-width grey divider */}
      <div
        role="tablist"
        className="flex items-center gap-4 border-b-4 border-[#cecece]"
      >
        {tabs.map((tab, i) => {
          const isActive = i === active;
          return (
            <button
              key={i}
              role="tab"
              type="button"
              aria-selected={isActive}
              disabled={tab.disabled}
              onClick={() => select(i)}
              className={clsx(
                pad,
                "relative -mb-1 flex items-center whitespace-nowrap text-[14px] leading-[20px]",
                "rounded-t-[4px] cursor-pointer",
                isActive
                  ? "border-b-4 border-[#74167e] text-[#101010] font-normal"
                  : "border-b-4 border-transparent text-[#74167e] font-medium",
                tab.disabled && "opacity-40 cursor-not-allowed"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active panel */}
      <div role="tabpanel" className="pt-4">
        {tabs[active]?.content}
      </div>
    </div>
  );
};