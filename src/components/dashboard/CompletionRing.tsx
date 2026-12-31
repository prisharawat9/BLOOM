import { cn } from "@/utils/cn";

export interface CompletionRingProps {
  completed: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function CompletionRing({
  completed,
  total,
  size = 148,
  strokeWidth = 11,
  className,
}: CompletionRingProps) {
  const safeTotal = total > 0 ? total : 1;
  const clamped = Math.min(Math.max(completed, 0), safeTotal);
  const percent = Math.round((clamped / safeTotal) * 100);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div
      role="progressbar"
      aria-label="Daily habit completion"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="completionRingGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A9BBA2" />
            <stop offset="55%" stopColor="#66866A" />
            <stop offset="100%" stopColor="#304B3A" />
          </linearGradient>
        </defs>

        {/* Soft sage track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E8EFE3"
          strokeWidth={strokeWidth}
        />

        {/* Animated progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#completionRingGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-serif text-3xl leading-none text-forest tabular-nums sm:text-[2.15rem]">
          {percent}%
        </span>
        <span className="mt-1.5 text-xs font-medium text-foreground-muted tabular-nums">
          {clamped} of {safeTotal}
        </span>
      </div>
    </div>
  );
}
