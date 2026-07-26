import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";

const button = cva(
  "inline-flex items-center justify-center gap-1 rounded-[4px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#74167e] focus-visible:ring-offset-1 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "bg-[#74167e] text-white hover:bg-[#220c26] disabled:bg-[#c7a2cb] disabled:hover:bg-[#c7a2cb]",
        secondary:
          "bg-white text-[#74167e] border border-[#74167e] hover:bg-[#fae2ff] disabled:text-[#c7a2cb] disabled:border-[#c7a2cb] disabled:bg-white disabled:hover:bg-white",
        tertiary:
          "bg-transparent text-[#74167e] underline-offset-2 hover:text-[#220c26] hover:underline disabled:text-[#c7a2cb] disabled:no-underline disabled:hover:no-underline",
      },
      size: {
        regular: "h-10 text-[16px] leading-[24px]",
        medium: "h-8 text-[16px] leading-[24px]",
        small: "h-6 text-[14px] leading-[16px]",
      },
      widthType: {
        fixed: "w-[183px] px-8 text-center",
        flexible: "px-4",
      },
    },
    compoundVariants: [
      { widthType: "flexible", size: "small", class: "px-3" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "regular",
      widthType: "flexible",
    },
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button> & {
    /** Optional leading icon (any SVG/element) */
    icon?: React.ReactNode;
  };

export const Button = ({
  variant,
  size,
  widthType,
  icon,
  className,
  children,
  ...props
}: ButtonProps) => (
  <button
    className={clsx(button({ variant, size, widthType }), className)}
    {...props}
  >
    {icon && <span className="inline-flex shrink-0 size-4">{icon}</span>}
    {children}
  </button>
);