"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { GardenPreview } from "@/components/garden/GardenPreview";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ProgressBar,
} from "@/components/ui";
import {
  SAMPLE_HABITS,
  SAMPLE_PROFILE,
  SAMPLE_QUOTE,
  SAMPLE_WEEKLY_ACTIVITY,
  SAMPLE_WEEKLY_CONSISTENCY,
  type SampleHabit,
} from "@/data/dashboardSample";
import { cn } from "@/utils/cn";
import { CompletionRing } from "./CompletionRing";
import { WeeklyActivityChart } from "./WeeklyActivityChart";

const noopSubscribe = () => () => {};

function getClientGreetingSnapshot(): string {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);
  return `${greeting}|${formattedDate}`;
}

function getServerGreetingSnapshot(): string {
  return "Welcome back|Thursday, December 31";
}

function CheckIcon({ checked }: { checked: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "h-3.5 w-3.5 transition-all duration-200",
        checked ? "scale-100 opacity-100" : "scale-75 opacity-0"
      )}
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function StreakGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-forest"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function LeafGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-sage"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function DashboardView() {
  const [habits, setHabits] = useState<SampleHabit[]>(SAMPLE_HABITS);

  const greetingData = useSyncExternalStore(
    noopSubscribe,
    getClientGreetingSnapshot,
    getServerGreetingSnapshot
  );
  const [greeting, dateLabel] = greetingData.split("|");

  const completedCount = habits.filter((h) => h.completed).length;
  const totalCount = habits.length;
  const completionPercent = Math.round((completedCount / totalCount) * 100);

  // Reflect live sample XP delta when toggling preview habits
  const initialCompletedXp = SAMPLE_HABITS.filter((h) => h.completed).reduce(
    (sum, h) => sum + h.xp,
    0
  );
  const currentCompletedXp = habits
    .filter((h) => h.completed)
    .reduce((sum, h) => sum + h.xp, 0);
  const previewXp = Math.max(
    0,
    SAMPLE_PROFILE.xpCurrent + (currentCompletedXp - initialCompletedXp)
  );
  const xpRemaining = Math.max(0, SAMPLE_PROFILE.xpNextLevel - previewXp);

  const weeklyData = SAMPLE_WEEKLY_ACTIVITY.map((point) =>
    point.isToday ? { ...point, completed: completedCount, goal: totalCount } : point
  );

  function toggleHabit(id: string) {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  }

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      {/* 1. Welcome section with greeting, date & motivational quote */}
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium tracking-[0.14em] text-sage uppercase">
              {dateLabel}
            </span>
            <Badge tone="outline" className="text-[11px]">
              Sample data
            </Badge>
          </div>
          <h1 className="font-serif text-4xl leading-[1.1] text-forest sm:text-5xl">
            {greeting}, {SAMPLE_PROFILE.firstName}
          </h1>
          <blockquote className="mt-1 max-w-xl font-serif text-base italic leading-relaxed text-foreground-muted sm:text-[1.0625rem]">
            &ldquo;{SAMPLE_QUOTE.text}&rdquo;
          </blockquote>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2 text-xs shadow-soft">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-peach"
          />
          <span className="font-medium text-forest tabular-nums">
            {SAMPLE_PROFILE.coins} coins
          </span>
          <span className="text-border-strong">·</span>
          <span className="text-foreground-muted">
            {SAMPLE_PROFILE.season}
          </span>
        </div>
      </header>

      {/* 7 & 8. Large illustrated garden preview centerpiece + "Visit My Garden" button */}
      <GardenPreview
        season={SAMPLE_PROFILE.season}
        plantsBlooming={SAMPLE_PROFILE.plantsBlooming}
        plantsGrowing={SAMPLE_PROFILE.plantsGrowing}
        completionPercent={completionPercent}
      />

      {/* 2, 4 & 5. Completion ring, Current streak, and XP/Level progress */}
      <section
        aria-label="Daily progress summary"
        className="grid gap-5 md:grid-cols-3"
      >
        {/* Daily completion progress ring */}
        <Card className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left md:flex-col md:text-center">
          <CompletionRing completed={completedCount} total={totalCount} size={136} />
          <div className="flex flex-col gap-1">
            <h2 className="font-serif text-xl text-forest">
              Daily Progress
            </h2>
            <p className="text-sm leading-relaxed text-foreground-muted">
              {completedCount === totalCount
                ? "All rituals tended for today."
                : `${totalCount - completedCount} gentle ${
                    totalCount - completedCount === 1 ? "ritual" : "rituals"
                  } left to water.`}
            </p>
          </div>
        </Card>

        {/* Current streak card */}
        <Card
          tone="peach"
          className="flex flex-col justify-between gap-6 bg-peach/35"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-peach bg-surface/80 shadow-soft">
              <StreakGlyph />
            </div>
            <Badge tone="peach" className="bg-surface/75">
              Active rhythm
            </Badge>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-foreground-muted uppercase">
              Current Streak
            </p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-serif text-5xl leading-none text-forest tabular-nums">
                {SAMPLE_PROFILE.currentStreak}
              </span>
              <span className="font-serif text-xl text-forest/80">days</span>
            </div>
            <p className="mt-2.5 text-sm text-foreground-muted">
              Best season streak:{" "}
              <span className="font-medium text-forest tabular-nums">
                {SAMPLE_PROFILE.bestStreak} days
              </span>
            </p>
          </div>
        </Card>

        {/* XP and level progress */}
        <Card
          tone="sage"
          className="flex flex-col justify-between gap-6 bg-pale-sage/75"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-sage uppercase">
                Level {SAMPLE_PROFILE.level}
              </p>
              <h2 className="mt-1 font-serif text-2xl text-forest">
                {SAMPLE_PROFILE.levelTitle}
              </h2>
            </div>
            <Badge tone="forest">
              {previewXp} XP
            </Badge>
          </div>

          <div className="flex flex-col gap-3">
            <ProgressBar
              label={`Progress to Level ${SAMPLE_PROFILE.level + 1}`}
              value={previewXp}
              max={SAMPLE_PROFILE.xpNextLevel}
              showValue
              tone="forest"
              size="md"
            />
            <p className="text-xs text-foreground-muted tabular-nums">
              {xpRemaining > 0
                ? `${xpRemaining} XP until your next garden unlock.`
                : "Ready to bloom into the next level."}
            </p>
          </div>
        </Card>
      </section>

      {/* 3 & 6. Today's habits + Weekly activity chart */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Today's habits cards */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex-row flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle>Today&apos;s Habits</CardTitle>
              <CardDescription className="mt-1">
                Tap a ritual card to preview how completion waters your progress.
              </CardDescription>
            </div>
            <Link
              href="/habits"
              className="text-xs font-medium text-sage transition-colors hover:text-forest"
            >
              View all →
            </Link>
          </CardHeader>

          <CardContent className="flex flex-col gap-3">
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleHabit(habit.id)}
                aria-pressed={habit.completed}
                className={cn(
                  "group flex w-full cursor-pointer items-center gap-4 rounded-[var(--radius-md)] border p-4 text-left",
                  "transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]",
                  habit.completed
                    ? "border-muted-green/55 bg-pale-sage/55"
                    : "border-border bg-surface-elevated hover:-translate-y-0.5 hover:border-sage/45 hover:shadow-soft"
                )}
              >
                {/* Check circle */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                    habit.completed
                      ? "border-sage bg-sage text-cream"
                      : "border-border-strong bg-cream group-hover:border-sage"
                  )}
                >
                  <CheckIcon checked={habit.completed} />
                </span>

                {/* Habit details */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "text-sm font-medium transition-colors sm:text-[0.9375rem]",
                        habit.completed
                          ? "text-forest/70 line-through decoration-sage/60"
                          : "text-forest"
                      )}
                    >
                      {habit.title}
                    </span>
                    <Badge tone={habit.tone} className="px-2.5 py-0.5 text-[11px]">
                      {habit.categoryLabel}
                    </Badge>
                  </div>
                  <p className="mt-1 truncate text-xs text-foreground-muted">
                    {habit.subtitle}
                  </p>
                </div>

                {/* Plant link & XP */}
                <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-forest/80">
                    <LeafGlyph />
                    {habit.plantName}
                  </span>
                  <span className="text-[11px] text-foreground-subtle tabular-nums">
                    {habit.timeWindow} · +{habit.xp} XP
                  </span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Weekly activity chart */}
        <div className="lg:col-span-5">
          <WeeklyActivityChart data={weeklyData} />
        </div>
      </section>

      {/* 9. Weekly consistency statistics */}
      <section aria-label="Weekly consistency statistics" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-sage uppercase">
              Weekly Consistency
            </p>
            <h2 className="mt-1 font-serif text-2xl text-forest sm:text-3xl">
              Your Gentle Rhythm
            </h2>
          </div>
          <span className="text-xs text-foreground-subtle">
            Preview metrics · Last 7 days
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_WEEKLY_CONSISTENCY.map((stat) => (
            <Card key={stat.id} tone={stat.tone} padding="sm" interactive>
              <p className="text-xs font-medium tracking-[0.06em] text-foreground-muted uppercase">
                {stat.label}
              </p>
              <p className="mt-2.5 font-serif text-3xl leading-none text-forest tabular-nums sm:text-[2rem]">
                {stat.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-foreground-muted">
                {stat.helper}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
