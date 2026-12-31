/**
 * TEMPORARY SAMPLE DATA FOR THE BLOOM DASHBOARD UI.
 * Replace with real Supabase queries once database integration is added.
 */

export type HabitCategory = "mind" | "body" | "focus" | "rest" | "care";

export interface SampleHabit {
  id: string;
  title: string;
  subtitle: string;
  category: HabitCategory;
  categoryLabel: string;
  tone: "sage" | "blush" | "peach" | "lavender" | "muted";
  timeWindow: string;
  xp: number;
  plantName: string;
  growthStage: string;
  completed: boolean;
}

export interface WeeklyActivityPoint {
  day: string;
  completed: number;
  goal: number;
  minutes: number;
  isToday?: boolean;
}

export interface ConsistencyStat {
  id: string;
  label: string;
  value: string;
  helper: string;
  tone: "sage" | "blush" | "peach" | "lavender";
}

export const SAMPLE_PROFILE = {
  firstName: "Aria",
  level: 4,
  levelTitle: "Budding Gardener",
  xpCurrent: 340,
  xpNextLevel: 500,
  coins: 185,
  currentStreak: 12,
  bestStreak: 19,
  season: "Spring",
  plantsBlooming: 5,
  plantsGrowing: 2,
} as const;

export const SAMPLE_QUOTE = {
  text: "Small rituals, tended gently each day, quietly become a life in full bloom.",
  author: "BLOOM Daily Note",
} as const;

export const SAMPLE_HABITS: SampleHabit[] = [
  {
    id: "habit-sunlight",
    title: "Morning sunlight & tea",
    subtitle: "10 unhurried minutes by the window",
    category: "care",
    categoryLabel: "Self-Care",
    tone: "peach",
    timeWindow: "7:30 AM",
    xp: 20,
    plantName: "Sunlit Tulip",
    growthStage: "Blooming",
    completed: true,
  },
  {
    id: "habit-walk",
    title: "Botanical walk",
    subtitle: "25 minutes outdoors, phone away",
    category: "body",
    categoryLabel: "Movement",
    tone: "sage",
    timeWindow: "12:15 PM",
    xp: 30,
    plantName: "Wild Fern",
    growthStage: "Flourishing",
    completed: true,
  },
  {
    id: "habit-study",
    title: "Deep focus session",
    subtitle: "Two calm 25-minute Pomodoro blocks",
    category: "focus",
    categoryLabel: "Focus",
    tone: "muted",
    timeWindow: "3:00 PM",
    xp: 35,
    plantName: "Camellia",
    growthStage: "Budding",
    completed: true,
  },
  {
    id: "habit-journal",
    title: "Evening gratitude note",
    subtitle: "Three small moments worth keeping",
    category: "mind",
    categoryLabel: "Reflection",
    tone: "blush",
    timeWindow: "8:30 PM",
    xp: 20,
    plantName: "Cherry Blossom",
    growthStage: "Budding",
    completed: false,
  },
  {
    id: "habit-sleep",
    title: "Wind-down & reading",
    subtitle: "Read 20 pages before turning out the lamp",
    category: "rest",
    categoryLabel: "Rest",
    tone: "lavender",
    timeWindow: "9:45 PM",
    xp: 25,
    plantName: "French Lavender",
    growthStage: "Sprouting",
    completed: false,
  },
];

export const SAMPLE_WEEKLY_ACTIVITY: WeeklyActivityPoint[] = [
  { day: "Mon", completed: 4, goal: 5, minutes: 55 },
  { day: "Tue", completed: 5, goal: 5, minutes: 70 },
  { day: "Wed", completed: 3, goal: 5, minutes: 40 },
  { day: "Thu", completed: 5, goal: 5, minutes: 65 },
  { day: "Fri", completed: 4, goal: 5, minutes: 50 },
  { day: "Sat", completed: 5, goal: 5, minutes: 80 },
  { day: "Sun", completed: 3, goal: 5, minutes: 45, isToday: true },
];

export const SAMPLE_WEEKLY_CONSISTENCY: ConsistencyStat[] = [
  {
    id: "consistency-rate",
    label: "Completion Rate",
    value: "83%",
    helper: "29 of 35 rituals completed",
    tone: "sage",
  },
  {
    id: "consistency-perfect",
    label: "Full Bloom Days",
    value: "3",
    helper: "All daily habits tended",
    tone: "peach",
  },
  {
    id: "consistency-focus",
    label: "Focus Time",
    value: "6h 45m",
    helper: "Across 16 calm sessions",
    tone: "lavender",
  },
  {
    id: "consistency-recovery",
    label: "Gentle Recoveries",
    value: "1",
    helper: "Rest day honored kindly",
    tone: "blush",
  },
];
