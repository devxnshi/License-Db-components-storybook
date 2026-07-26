import { clsx } from "clsx";
import React from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
  /** Marks the root/starting folder — renders with a highlight chip */
  highlighted?: boolean;
};

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** Collapse the middle items into a "…" when the path is long */
  collapsed?: boolean;
  /** How many trailing items to keep visible when collapsed */
  visibleTrailing?: number;
  onNavigate?: (item: BreadcrumbItem, index: number) => void;
  className?: string;
};

const Separator = () => (
  <span className="text-[13px] leading-[16px] text-[#101010] select-none">/</span>
);

const linkText =
  "text-[13px] leading-[16px] font-normal p-0.5 whitespace-nowrap";

export const Breadcrumb = ({
  items,
  collapsed = false,
  visibleTrailing = 2,
  onNavigate,
  className,
}: BreadcrumbProps) => {
  const renderItem = (item: BreadcrumbItem, index: number, isLast: boolean) => {
    // Active / current page — non-interactive, dark grey
    if (isLast) {
      return (
        <span
          key={index}
          aria-current="page"
          className={clsx(linkText, "text-[#303030]")}
        >
          {item.label}
        </span>
      );
    }

    // Highlighted root — grey chip background
    if (item.highlighted) {
      return (
        <button
          key={index}
          onClick={() => onNavigate?.(item, index)}
          className={clsx(
            linkText,
            "rounded-[4px] bg-[#ededed] px-1 text-[#74167e] cursor-pointer hover:underline"
          )}
        >
          {item.label}
        </button>
      );
    }

    // Default navigable link — purple, underlines on hover
    return (
      <button
        key={index}
        onClick={() => onNavigate?.(item, index)}
        className={clsx(linkText, "text-[#74167e] cursor-pointer hover:underline")}
      >
        {item.label}
      </button>
    );
  };

  // Decide which items to show
  let shown: (BreadcrumbItem | "ellipsis")[] = items;
  if (collapsed && items.length > visibleTrailing + 1) {
    shown = [
      items[0],
      "ellipsis",
      ...items.slice(items.length - visibleTrailing),
    ];
  }

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1 h-5 m-0 p-0 list-none">
        {shown.map((entry, i) => {
          const isLastVisual = i === shown.length - 1;

          if (entry === "ellipsis") {
            return (
              <li key="ellipsis" className="flex items-center gap-1">
                <span className="flex items-center justify-center rounded-[4px] bg-[#ededed] px-1 h-4">
                  <span className="text-[13px] leading-[16px] text-[#303030]">…</span>
                </span>
                <Separator />
              </li>
            );
          }

          // map visual index back to the real "is this the last real item" check
          const realIsLast =
            shown[shown.length - 1] === entry && isLastVisual;

          return (
            <li key={i} className="flex items-center gap-1">
              {renderItem(entry, i, realIsLast)}
              {!isLastVisual && <Separator />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};