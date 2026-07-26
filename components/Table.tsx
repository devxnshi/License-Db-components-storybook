import { clsx } from "clsx";
import React from "react";

export type TableSize = "large" | "medium" | "small";

const SizeContext = React.createContext<TableSize>("large");

const padY: Record<TableSize, string> = {
  large: "py-[14px]",
  medium: "py-2",
  small: "py-1",
};

export type TableProps = React.TableHTMLAttributes<HTMLTableElement> & {
  size?: TableSize;
};

export const Table = ({ size = "large", className, children, ...props }: TableProps) => (
  <SizeContext.Provider value={size}>
    <table
      className={clsx(
        "w-full border-collapse text-[14px] leading-[20px]",
        "border border-[#cecece]",
        className
      )}
      {...props}
    >
      {children}
    </table>
  </SizeContext.Provider>
);

export const TableHead = ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <thead {...props}>{children}</thead>
);

export const TableBody = ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody {...props}>{children}</tbody>
);

export const TableRow = ({ className, children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={className} {...props}>{children}</tr>
);

type CellCommonProps = {
  checkbox?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export type TableHeadCellProps = React.ThHTMLAttributes<HTMLTableCellElement> & CellCommonProps;

export const TableHeadCell = ({
  checkbox,
  checked,
  onCheckedChange,
  className,
  children,
  ...props
}: TableHeadCellProps) => {
  const size = React.useContext(SizeContext);
  return (
    <th
      className={clsx(
        "text-left align-middle bg-[#ededed] border-y border-[#cecece] px-4 font-semibold text-[#101010]",
        padY[size],
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-2">
        {checkbox && (
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onCheckedChange?.(e.target.checked)}
            className="size-[18px] accent-[#74167e] cursor-pointer"
          />
        )}
        {children}
      </span>
    </th>
  );
};

export type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement> & CellCommonProps;

export const TableCell = ({
  checkbox,
  checked,
  onCheckedChange,
  className,
  children,
  ...props
}: TableCellProps) => {
  const size = React.useContext(SizeContext);
  return (
    <td
      className={clsx(
        "align-middle bg-white border-y border-[#cecece] px-4 font-normal text-[#101010]",
        padY[size],
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-2">
        {checkbox && (
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onCheckedChange?.(e.target.checked)}
            className="size-4 accent-[#74167e] cursor-pointer"
          />
        )}
        {children}
      </span>
    </td>
  );
};