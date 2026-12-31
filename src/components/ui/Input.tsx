import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  id,
  className,
  containerClassName,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  const descriptionId = inputId && (error || hint) ? `${inputId}-desc` : undefined;

  return (
    <div className={cn("flex w-full flex-col gap-1.5", containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-forest tracking-[0.005em]"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 text-foreground-subtle"
          >
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptionId}
          className={cn(
            "h-11 w-full rounded-[var(--radius-md)] border border-border-strong/80 bg-surface-elevated px-4 text-sm text-ink",
            "placeholder:text-foreground-subtle",
            "transition-all duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            "hover:border-sage/60",
            "focus:border-sage focus:outline-none focus:ring-4 focus:ring-[var(--ring)]",
            "disabled:cursor-not-allowed disabled:bg-pale-sage/40 disabled:opacity-60",
            Boolean(leftIcon) && "pl-10",
            Boolean(rightIcon) && "pr-10",
            error &&
              "border-[#b9776d] focus:border-[#a86258] focus:ring-[rgba(185,119,109,0.22)]",
            className
          )}
          {...props}
        />

        {rightIcon && (
          <span className="absolute right-3.5 text-foreground-subtle">
            {rightIcon}
          </span>
        )}
      </div>

      {error ? (
        <p id={descriptionId} className="text-xs text-[#9e5b52]">
          {error}
        </p>
      ) : hint ? (
        <p id={descriptionId} className="text-xs text-foreground-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 4,
  className,
  containerClassName,
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;
  const descriptionId =
    textareaId && (error || hint) ? `${textareaId}-desc` : undefined;

  return (
    <div className={cn("flex w-full flex-col gap-1.5", containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-sm font-medium text-forest tracking-[0.005em]"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionId}
        className={cn(
          "w-full resize-y rounded-[var(--radius-md)] border border-border-strong/80 bg-surface-elevated px-4 py-3 text-sm leading-relaxed text-ink",
          "placeholder:text-foreground-subtle",
          "transition-all duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          "hover:border-sage/60",
          "focus:border-sage focus:outline-none focus:ring-4 focus:ring-[var(--ring)]",
          "disabled:cursor-not-allowed disabled:bg-pale-sage/40 disabled:opacity-60",
          error &&
            "border-[#b9776d] focus:border-[#a86258] focus:ring-[rgba(185,119,109,0.22)]",
          className
        )}
        {...props}
      />

      {error ? (
        <p id={descriptionId} className="text-xs text-[#9e5b52]">
          {error}
        </p>
      ) : hint ? (
        <p id={descriptionId} className="text-xs text-foreground-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
