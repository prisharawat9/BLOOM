"use client";

import { useState } from "react";
import type { WeeklyActivityPoint } from "@/data/dashboardSample";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { cn } from "@/utils/cn";

export interface WeeklyActivityChartProps {
  data: WeeklyActivityPoint[];
}

export function WeeklyActivityChart({ data }: WeeklyActivityChartProps) {
  const defaultSelected =
    data.find((d) => d.isToday)?.day ?? data[data.length - 1]?.day ?? null;
  const [activeDay, setActiveDay] = useState<string | null>(defaultSelected);

  const selectedPoint =
    data.find((point) => point.day === activeDay) ?? data[data.length - 1];
  const totalCompleted = data.reduce((sum, item) => sum + item.completed, 0);
  const totalGoal = data.reduce((sum, item) => sum + item.goal, 0);

  return (
    <Card className="flex h-full flex-col justify-between">
      <CardHeader className="flex-row flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle>Weekly Activity</CardTitle>
          <CardDescription className="mt-1">
            Daily rituals tended over the past seven days.
          </CardDescription>
        </div>
        <Badge tone="sage" dot>
          {totalCompleted}/{totalGoal} this week
        </Badge>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-end">
        {/* Selected day readout */}
        {selectedPoint && (
          <div className="mb-5 flex items-center justify-between rounded-[var(--radius-md)] border border-border/80 bg-cream/80 px-4 py-2.5 text-xs">
            <span className="font-medium text-forest">
              {selectedPoint.isToday
                ? `${selectedPoint.day} · Today`
                : selectedPoint.day}
            </span>
            <span className="text-foreground-muted tabular-nums">
              {selectedPoint.completed} of {selectedPoint.goal} habits ·{" "}
              {selectedPoint.minutes} min mindful
            </span>
          </div>
        )}

        {/* Botanical rounded bar chart */}
        <div
          role="list"
          aria-label="Weekly habit completion bars"
          className="relative grid h-48 grid-cols-7 items-end gap-2.5 border-b border-border/80 pt-4 pb-3 sm:gap-4"
        >
          {/* Subtle guide lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-4 border-t border-dashed border-border"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-border/70"
          />

          {data.map((point) => {
            const safeGoal = point.goal > 0 ? point.goal : 1;
            const heightPct = Math.round(
              Math.min(point.completed / safeGoal, 1) * 100
            );
            const isSelected = selectedPoint?.day === point.day;
            const isFull = point.completed >= point.goal;

            return (
              <div
                key={point.day}
                role="listitem"
                className="relative z-10 flex h-full flex-col items-center justify-end gap-2"
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveDay(point.day)}
                  onFocus={() => setActiveDay(point.day)}
                  onClick={() => setActiveDay(point.day)}
                  aria-label={`${point.day}: ${point.completed} of ${point.goal} habits completed`}
                  className="group flex h-full w-full cursor-pointer flex-col items-center justify-end rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
                >
                  {/* Full-day tiny blossom dot */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mb-1.5 h-1.5 w-1.5 rounded-full transition-opacity duration-300",
                      isFull ? "bg-peach opacity-100" : "opacity-0"
                    )}
                  />

                  {/* Bar track + fill */}
                  <div className="relative flex h-[78%] w-full max-w-[34px] items-end overflow-hidden rounded-full bg-pale-sage/85">
                    <div
                      className={cn(
                        "w-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        point.isToday
                          ? "bg-forest"
                          : isSelected
                            ? "bg-sage"
                            : isFull
                              ? "bg-sage/85"
                              : "bg-muted-green"
                      )}
                      style={{ height: `${Math.max(heightPct, 10)}%` }}
                    />
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Day labels */}
        <div className="mt-2.5 grid grid-cols-7 gap-2.5 text-center sm:gap-4">
          {data.map((point) => {
            const isSelected = selectedPoint?.day === point.day;
            return (
              <span
                key={point.day}
                className={cn(
                  "text-xs transition-colors",
                  point.isToday || isSelected
                    ? "font-medium text-forest"
                    : "text-foreground-subtle"
                )}
              >
                {point.day}
              </span>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
