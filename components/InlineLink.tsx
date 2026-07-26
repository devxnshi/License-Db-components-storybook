import { clsx } from "clsx";
import React from "react";

export type InlineLinkProps =
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
    /** sm = 13px, md = 14px, lg = 16px (table/package links) */
    size?: "sm" | "md" | "lg";
    /** Leading icon (any SVG/element) */
    icon?: React.ReactNode;
    /** Semibold "highlight" style for emphasized links */
    emphasized?: boolean;
    /** Current page / end of path — renders as non-interactive grey text */
    active?: boolean;
    /** Non-interactive plain black text (e.g. current row value) */
    nonInteractive?: boolean;
    /** Dimmed, unclickable */
    disabled?: boolean;
    children: React.ReactNode;
  };

const sizeClasses = {
  sm: "text-[13px] leading-[16px]",
  md: "text-[14px] leading-[20px]",
  lg: "text-[16px] leading-[24px]",
} as const;

export const InlineLink = ({
  size = "md",
  icon,
  emphasized = false,
  active = false,
  nonInteractive = false,
  disabled = false,
  className,
  children,
  href,
  ...props
}: InlineLinkProps) => {
  const base = clsx(
    "inline-flex items-center gap-1 p-0.5 align-baseline",
    sizeClasses[size]
  );

  // Non-interactive renderings → plain <span>, no hover
  if (active) {
    return (
      <span className={clsx(base, "text-[#303030]", className)}>
        {icon}
        {children}
      </span>
    );
  }
  if (nonInteractive) {
    return (
      <span className={clsx(base, "font-bold text-[#101010]", className)}>
        {icon}
        {children}
      </span>
    );
  }
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className={clsx(base, "font-bold text-[#c7a2cb] cursor-not-allowed", className)}
      >
        {icon}
        {children}
      </span>
    );
  }

  // Interactive link → purple, darkens + underlines on hover
  return (
    <a
      href={href}
      className={clsx(
        base,
        "text-[#74167e] cursor-pointer no-underline",
        "hover:text-[#220c26] hover:font-semibold hover:underline hover:decoration-[#220c26] underline-offset-2",
        emphasized && "font-semibold",
        size === "lg" && "font-bold",
        className
      )}
      {...props}>
      {icon}
      {children}
    </a>
  );
};