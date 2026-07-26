import { clsx } from "clsx";

export type PaginationProps = {
  /** 1-based current page */
  page: number;
  /** total number of pages */
  totalPages: number;
  /** how many page numbers to show around the current page */
  siblingCount?: number;
  onPageChange?: (page: number) => void;
  className?: string;
};

const ArrowIcon = ({ direction }: { direction: "left" | "right" }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden
    style={{ transform: direction === "right" ? "scaleX(-1)" : undefined }}
  >
    <path
      d="M10 3 5 8l5 5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Builds the list of pages/ellipses to render */
function getRange(page: number, total: number, siblings: number): (number | "…")[] {
  const totalNumbers = siblings * 2 + 5; // first, last, current, 2 ellipses
  if (total <= totalNumbers) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, total);
  const showLeftDots = left > 2;
  const showRightDots = right < total - 1;

  const range: (number | "…")[] = [1];
  if (showLeftDots) range.push("…");
  for (let i = Math.max(left, 2); i <= Math.min(right, total - 1); i++) range.push(i);
  if (showRightDots) range.push("…");
  if (total > 1) range.push(total);
  return range;
}

export const Pagination = ({
  page,
  totalPages,
  siblingCount = 1,
  onPageChange,
  className,
}: PaginationProps) => {
  const pages = getRange(page, totalPages, siblingCount);
  const atStart = page <= 1;
  const atEnd = page >= totalPages;

  const cellBase =
    "flex items-center justify-center rounded-[4px] text-[13px] leading-[16px] min-w-6 px-2 py-1 cursor-pointer";

  return (
    <nav aria-label="Pagination" className={clsx("flex items-center gap-1", className)}>
      {/* Previous */}
      <button
        type="button"
        disabled={atStart}
        onClick={() => onPageChange?.(page - 1)}
        className={clsx(
          "flex items-center gap-1 rounded-[4px] px-2 py-1 text-[13px] leading-[16px] font-normal",
          atStart
            ? "text-[#c7a2cb] cursor-not-allowed"
            : "text-[#74167e] cursor-pointer hover:bg-[#ededed]"
        )}
      >
        <ArrowIcon direction="left" />
        Previous
      </button>

      {/* Page numbers */}
      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`dots-${i}`}
            className="flex items-center justify-center min-w-6 px-2 py-1 text-[13px] leading-[16px] text-[#616161] select-none"
          >
            …
          </span>
        ) : p === page ? (
          <button
            key={p}
            type="button"
            aria-current="page"
            className={clsx(cellBase, "bg-[#74167e] font-medium text-white")}
          >
            {p}
          </button>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange?.(p)}
            className={clsx(cellBase, "bg-white font-normal text-[#101010] hover:bg-[#ededed]")}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        type="button"
        disabled={atEnd}
        onClick={() => onPageChange?.(page + 1)}
        className={clsx(
          "flex items-center gap-1 rounded-[4px] px-2 py-1 text-[13px] leading-[16px] font-normal",
          atEnd
            ? "text-[#c7a2cb] cursor-not-allowed"
            : "text-[#74167e] cursor-pointer hover:bg-[#ededed]"
        )}
      >
        Next
        <ArrowIcon direction="right" />
      </button>
    </nav>
  );
};