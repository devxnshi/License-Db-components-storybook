import { clsx } from "clsx";
import React from "react";
import { SearchBar } from "./SearchBar";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";

export type PageHeadingProps = {
  /** Page title (H1) */
  title: string;
  /** Breadcrumb trail; when provided, renders below the title row */
  breadcrumbs?: BreadcrumbItem[];
  /** Right-side action area. Defaults to a search bar. */
  actions?: React.ReactNode;
  /** Placeholder for the default search (used only when `actions` isn't given) */
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
};

export const PageHeading = ({
  title,
  breadcrumbs,
  actions,
  searchPlaceholder = "Search Licenses",
  onSearch,
  className,
}: PageHeadingProps) => {
  const rightSlot =
    actions ?? (
      <div className="w-[326px]">
        <SearchBar
          placeholder={searchPlaceholder}
          onSearch={onSearch}
          containerClassName="w-full"
        />
      </div>
    );

  return (
    <div className={clsx("flex flex-col gap-4 bg-white p-6 w-full", className)}>
      <div className="flex flex-col gap-4">
        {/* Title + actions row */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-[32px] leading-[40px] font-bold text-[#101010]">
            {title}
          </h1>
          <div className="flex items-center justify-end shrink-0">{rightSlot}</div>
        </div>

        {/* Optional breadcrumb trail */}
        {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} />}
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[#cecece]" />
    </div>
  );
};