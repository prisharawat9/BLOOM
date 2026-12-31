import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type BadgeTone =
  | "sage"
  | "forest"
  | "muted"
  | "blush"
  | "peach"
  | "lavender"
  | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  dot?: boolean;
  icon?: ReactNode;
}

const toneClasses: Record<BadgeTone, string> = {
  sage: "bg-pale-sage text-forest border border-muted-green/45",
  forest: "bg-forest text-cream border border-forest",
  muted: "bg-muted-green/25 text-ink border border-muted-green/40",
  blush: "bg-blush text-forest border border-blush",
  peach: "bg-peach/60 text-forest border border-peach",
  lavender: "bg-lavender text-forest border border-lavender",
  outline: "bg-transparent text-foreground-muted border border-border-strong",
};

const dotClasses: Record<BadgeTone, string> = {
  sage: "bg-sage",
  forest: "bg-pale-sage",
  muted: "bg-sage",
  blush: "bg-[#c88882]",
  peach: "bg-[#c98b5b]",
  lavender: "bg-[#887cb3]",
  outline: "bg-muted-green",
};

export function Badge({
  tone = "sage",
  dot = false,
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-[0.015em] whitespace-nowrap",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("h-1.5 w-1.5 rounded-full", dotClasses[tone])}
        />
      )}
      {icon && (
        <span aria-hidden="true" className="shrink-0">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
