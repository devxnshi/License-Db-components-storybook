import { clsx } from "clsx";
import React from "react";

export type BackgroundBlurProps = {
  /** "light" = white tint, "dark" = near-black tint */
  variant?: "light" | "dark";
  /** Fill the viewport (fixed) or the nearest positioned parent (absolute) */
  fullscreen?: boolean;
  /** Fires when the overlay itself (not its children) is clicked */
  onClick?: () => void;
  /** Foreground content, centered above the blur */
  children?: React.ReactNode;
  className?: string;
};

export const BackgroundBlur = ({
  variant = "light",
  fullscreen = true,
  onClick,
  children,
  className,
}: BackgroundBlurProps) => (
  <div
    onClick={onClick}
    role="presentation"
    className={clsx(
      fullscreen ? "fixed" : "absolute",
      "inset-0 z-40 flex items-center justify-center",
      "backdrop-blur-[2.5px]",
      variant === "dark" ? "bg-[rgba(16,16,16,0.8)]" : "bg-[rgba(255,255,255,0.8)]",
      className
    )}
  >
    {children}
  </div>
);