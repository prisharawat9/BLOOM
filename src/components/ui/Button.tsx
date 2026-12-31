import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "primary"
  | "forest"
  | "secondary"
  | "soft"
  | "ghost"
  | "blush";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-sage text-cream shadow-soft hover:bg-sage-hover hover:shadow-lifted active:translate-y-px",
  forest:
    "bg-forest text-cream shadow-soft hover:bg-forest-hover hover:shadow-lifted active:translate-y-px",
  secondary:
    "bg-surface-elevated text-forest border border-border-strong shadow-soft hover:bg-pale-sage/60 hover:border-sage/50 active:translate-y-px",
  soft:
    "bg-pale-sage text-forest hover:bg-muted-green/45 active:translate-y-px",
  ghost:
    "bg-transparent text-forest hover:bg-pale-sage/70 active:bg-pale-sage",
  blush:
    "bg-blush text-forest hover:bg-blush/80 shadow-soft hover:shadow-lifted active:translate-y-px",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-7 text-base gap-2.5",
  icon: "h-10 w-10 p-0",
};

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function getButtonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    "inline-flex cursor-pointer items-center justify-center rounded-full font-medium tracking-[0.005em] whitespace-nowrap",
    "transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  leftIcon,
  rightIcon,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
