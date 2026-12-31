import { cn } from "@/utils/cn";

export type ProgressTone = "sage" | "forest" | "blush" | "peach" | "lavender";
export type ProgressSize = "sm" | "md" | "lg";

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  tone?: ProgressTone;
  size?: ProgressSize;
  className?: string;
}

const fillClasses: Record<ProgressTone, string> = {
  sage: "bg-sage",
  forest: "bg-forest",
  blush: "bg-[#d59c97]",
  peach: "bg-[#d79e72]",
  lavender: "bg-[#9d92c4]",
};

const trackClasses: Record<ProgressSize, string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-3.5",
};

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  tone = "sage",
  size = "md",
  className,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percentage = Math.round((clamped / safeMax) * 100);

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? (
            <span className="font-medium text-forest">{label}</span>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="tabular-nums text-foreground-muted">
              {percentage}%
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        className={cn(
          "w-full overflow-hidden rounded-full bg-pale-sage",
          trackClasses[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            fillClasses[tone]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
