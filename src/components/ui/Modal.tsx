"use client";

import { useEffect, useId, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  footer?: ReactNode;
  size?: ModalSize;
  className?: string;
  children: ReactNode;
}

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

export function Modal({
  open,
  onClose,
  title,
  description,
  footer,
  size = "md",
  className,
  children,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-bloom-fade fixed inset-0 bg-forest/30 backdrop-blur-[4px]"
      />

      <div
        className={cn(
          "animate-bloom-modal relative z-10 w-full rounded-[var(--radius-xl)] border border-border bg-surface-elevated p-6 shadow-modal sm:p-8",
          sizeClasses[size],
          className
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className={cn(
            "absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground-muted",
            "transition-colors duration-200 hover:bg-pale-sage hover:text-forest",
            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="h-4 w-4"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {(title || description) && (
          <div className="pr-10">
            {title && (
              <h2
                id={titleId}
                className="font-serif text-2xl leading-snug text-forest sm:text-[1.75rem]"
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                id={descriptionId}
                className="mt-2 text-sm leading-relaxed text-foreground-muted"
              >
                {description}
              </p>
            )}
          </div>
        )}

        <div className={cn((title || description) && "mt-6")}>{children}</div>

        {footer && (
          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-border/70 pt-5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
