import { clsx } from "clsx";
import React from "react";

export type IconName =
  | "chevron-down" | "chevron-up" | "chevron-right" | "chevron-left"
  | "arrow-left" | "arrow-right"
  | "close" | "plus" | "minus" | "check"
  | "search" | "eye" | "eye-off"
  | "user" | "folder" | "file" | "file-edit" | "copy" | "edit" | "calendar" | "tag"
  | "delete" | "download" | "upload" | "import" | "export" | "login" | "logout"
  | "more-horizontal" | "more-vertical" | "undo" | "history" | "star" | "star-filled"
  | "error" | "success" | "info" | "warning"
  | "error-filled" | "success-filled" | "info-filled" | "warning-filled";

/** Stroke-based icon paths on a 0 0 24 24 grid, using currentColor. */
const strokeIcons: Partial<Record<IconName, React.ReactNode>> = {
  "chevron-down": <path d="M6 9l6 6 6-6" />,
  "chevron-up": <path d="M6 15l6-6 6 6" />,
  "chevron-right": <path d="M9 6l6 6-6 6" />,
  "chevron-left": <path d="M15 6l-6 6 6 6" />,
  "arrow-left": <><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></>,
  "arrow-right": <><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></>,
  "close": <><path d="M18 6 6 18" /><path d="M6 6l12 12" /></>,
  "plus": <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  "minus": <path d="M5 12h14" />,
  "check": <path d="M20 6 9 17l-5-5" />,
  "search": <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></>,
  "eye": <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
  "eye-off": <><path d="M2 12s3.5-7 10-7c1.5 0 2.9.3 4.1.9" /><path d="M22 12s-3.5 7-10 7c-1.5 0-2.9-.3-4.1-.9" /><path d="M10.6 10.6a3 3 0 0 0 4.2 4.2" /><path d="M3 3l18 18" /></>,
  "user": <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  "folder": <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  "file": <><path d="M6 2h8l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" /><path d="M14 2v4h4" /></>,
  "file-edit": <><path d="M6 2h6l4 4v3" /><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h5" /><path d="M18.5 13.5a1.4 1.4 0 0 1 2 2L16 20l-2.5.5.5-2.5Z" /></>,
  "copy": <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /></>,
  "edit": <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
  "calendar": <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M3 10h18" /><path d="M8 2v4" /><path d="M16 2v4" /></>,
  "tag": <><path d="M20.6 13.4 12 22l-9-9V4a1 1 0 0 1 1-1h9l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.2" /></>,
  "delete": <><path d="M4 7h16" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" /></>,
  "download": <><path d="M12 3v12" /><path d="M8 11l4 4 4-4" /><path d="M4 21h16" /></>,
  "upload": <><path d="M12 21V9" /><path d="M8 13l4-4 4 4" /><path d="M4 3h16" /></>,
  "import": <><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /><path d="M12 3v12" /><path d="M8 11l4 4 4-4" /></>,
  "export": <><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /><path d="M12 15V3" /><path d="M8 7l4-4 4 4" /></>,
  "login": <><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><path d="M10 17l5-5-5-5" /><path d="M15 12H3" /></>,
  "logout": <><path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></>,
  "more-horizontal": <><circle cx="5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="19" cy="12" r="1.4" /></>,
  "more-vertical": <><circle cx="12" cy="5" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="12" cy="19" r="1.4" /></>,
  "undo": <><path d="M9 15l-5-5 5-5" /><path d="M4 10h10a6 6 0 0 1 0 12H9" /></>,
  "history": <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 4v4h4" /><path d="M12 8v4l3 2" /></>,
  "star": <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18.3 6.2 21l1.1-6.5L2.6 9.8l6.5-.9Z" />,
  "error": <><circle cx="12" cy="12" r="9" /><path d="M12 8v5" /><path d="M12 16h.01" /></>,
  "success": <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
  "info": <><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" /></>,
  "warning": <><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4" /><path d="M12 17h.01" /></>,
};

/** Filled variants (fill = currentColor). */
const filledIcons: Partial<Record<IconName, React.ReactNode>> = {
  "star-filled": <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18.3 6.2 21l1.1-6.5L2.6 9.8l6.5-.9Z" />,
  "error-filled": <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z" />,
  "success-filled": <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.3-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4-6.8 6.8Z" />,
  "info-filled": <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z" />,
  "warning-filled": <path d="M1 21h22L12 2 1 21Zm12-3h-2v-2h2v2Zm0-4h-2v-4h2v4Z" />,
};

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  /** pixel size (icons are square). Design uses 16, 20, 24. */
  size?: number;
};

export const Icon = ({ name, size = 24, className, ...props }: IconProps) => {
  const filled = name in filledIcons;
  const content = filled ? filledIcons[name] : strokeIcons[name];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={clsx("inline-block shrink-0", className)}
      aria-hidden
      {...props}
    >
      {content}
    </svg>
  );
};