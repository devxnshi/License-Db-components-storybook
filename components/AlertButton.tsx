import { clsx } from "clsx";

export type AlertButtonType = "error" | "warning" | "info" | "success";
export type AlertButtonStyle = "primary" | "secondary" | "tertiary";
export type AlertButtonSize = "regular" | "medium" | "small";

// [main, hover, fill] per type
const palette: Record<AlertButtonType, { main: string; hover: string; fill: string }> = {
  error: { main: "#d02216", hover: "#a41411", fill: "#ffebee" },
  warning: { main: "#ef6c00", hover: "#af4f00", fill: "#fff3e0" },
  info: { main: "#0076b6", hover: "#00669d", fill: "#e1f5fe" },
  success: { main: "#2e7d32", hover: "#1e4620", fill: "#e8f5e9" },
};

export type AlertButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
  type?: AlertButtonType;
  buttonStyle?: AlertButtonStyle;
  size?: AlertButtonSize;
};

export const AlertButton = ({
  type = "error",
  buttonStyle = "primary",
  size = "regular",
  className,
  children = "Button text",
  style,
  ...props
}: AlertButtonProps) => {
  const c = palette[type];

  // shared box: 4px radius, medium Inter, disabled dims to 40%
  const base =
    "inline-flex items-center justify-center rounded-[4px] font-medium cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

  const sizing =
    size === "small"
      ? "gap-1 px-3 py-1 text-[14px] leading-[16px]"
      : size === "medium"
      ? "px-4 py-1 text-[16px] leading-[24px]"
      : "px-4 py-2 text-[16px] leading-[24px]";

  // per-style colors via inline CSS vars so hover can reference them
  const vars = {
    "--main": c.main,
    "--hover": c.hover,
    "--fill": c.fill,
  } as React.CSSProperties;

  const styleClasses = {
    primary:
      "text-white bg-[var(--main)] hover:bg-[var(--hover)] disabled:hover:bg-[var(--main)]",
    secondary:
      "border border-[var(--main)] text-[var(--main)] bg-transparent hover:bg-[var(--fill)] disabled:hover:bg-transparent",
    tertiary:
      "text-[var(--main)] bg-transparent underline-offset-4 hover:underline disabled:hover:no-underline",
  }[buttonStyle];

  return (
    <button
      className={clsx(base, sizing, styleClasses, className)}
      style={{ ...vars, ...style }}
      {...props}
    >
      {children}
    </button>
  );
};