import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export type CardTone =
  | "default"
  | "sage"
  | "blush"
  | "peach"
  | "lavender"
  | "outline";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  padding?: CardPadding;
  interactive?: boolean;
}

const toneClasses: Record<CardTone, string> = {
  default: "bg-surface border border-border shadow-soft",
  sage: "bg-pale-sage border border-muted-green/40 shadow-soft",
  blush: "bg-blush/65 border border-blush shadow-soft",
  peach: "bg-peach/45 border border-peach/80 shadow-soft",
  lavender: "bg-lavender/65 border border-lavender shadow-soft",
  outline: "bg-transparent border border-border-strong",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

export function Card({
  tone = "default",
  padding = "md",
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)]",
        "transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        toneClasses[tone],
        paddingClasses[padding],
        interactive &&
          "cursor-pointer hover:-translate-y-0.5 hover:border-sage/40 hover:shadow-lifted",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-serif text-xl leading-snug text-forest sm:text-2xl",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-foreground-muted", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-5", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-5",
        className
      )}
      {...props}
    />
  );
}
