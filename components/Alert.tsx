import { clsx } from "clsx";
import { cva, type VariantProps } from "class-variance-authority";

const alert = cva(
  "flex gap-3 items-start px-4 py-3 rounded-[4px] w-full",
  {
    variants: {
      type: {
        error: "bg-[#ffebee] text-[#a41411]",
        warning: "bg-[#fff3e0] text-[#af4f00]",
        info: "bg-[#e1f5fe] text-[#00669d]",
        success: "bg-[#e8f5e9] text-[#1e4620]",
      },
    },
    defaultVariants: { type: "error" },
  }
);

const actionButtonColor = {
  error: "bg-[#d02216]",
  warning: "bg-[#ef6c00]",
  info: "bg-[#0076b6]",
  success: "bg-[#2e7d32]",
} as const;

type AlertType = "error" | "warning" | "info" | "success";

const TypeIcon = ({ type }: { type: AlertType }) => {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  switch (type) {
    case "success":
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.3-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4-6.8 6.8Z" />
        </svg>
      );
    case "warning":
      return (
        <svg {...common}>
          <path d="M1 21h22L12 2 1 21Zm12-3h-2v-2h2v2Zm0-4h-2v-4h2v4Z" />
        </svg>
      );
    case "info":
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z" />
        </svg>
      );
    default: // error
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z" />
        </svg>
      );
  }
};

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7l1.4-1.4L10.6 10.6l6.3-6.3 1.4 1.4Z" transform="translate(1.4 0)" />
  </svg>
);

export type AlertProps = VariantProps<typeof alert> & {
  /** Bold heading line; omit for description-only alerts */
  title?: string;
  /** Main message text */
  description: string;
  /** Action button label; omit for no button */
  buttonText?: string;
  onButtonClick?: () => void;
  /** Show the dismiss (✕) icon */
  dismissible?: boolean;
  onClose?: () => void;
  className?: string;
};

export const Alert = ({
  type = "error",
  title,
  description,
  buttonText,
  onButtonClick,
  dismissible = true,
  onClose,
  className,
}: AlertProps) => {
  const safeType = (type ?? "error") as AlertType;
  return (
    <div className={clsx(alert({ type }), className)} role="alert">
      <span className="shrink-0 size-6">
        <TypeIcon type={safeType} />
      </span>

      <div className="flex flex-1 min-w-0 flex-col gap-1">
        {title && <p className="font-semibold text-[16px] leading-[24px]">{title}</p>}
        <p className="font-normal text-[14px] leading-[20px]">{description}</p>
      </div>

      {buttonText && (
        <button
          type="button"
          onClick={onButtonClick}
          className={clsx(
            "shrink-0 rounded-[4px] px-4 py-2 text-[16px] font-medium leading-[24px] text-white cursor-pointer",
            actionButtonColor[safeType]
          )}
        >
          {buttonText}
        </button>
      )}

      {dismissible && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="shrink-0 size-6 cursor-pointer"
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
};