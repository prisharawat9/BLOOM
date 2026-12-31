import type { ComponentType, SVGProps } from "react";
import {
  AchievementsIcon,
  AnalyticsIcon,
  ChallengesIcon,
  DashboardIcon,
  FocusTimerIcon,
  GardenIcon,
  HabitsIcon,
  JournalIcon,
  SettingsIcon,
  ShopIcon,
} from "./NavIcons";

export interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  section: "sanctuary" | "wellness" | "preferences";
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: DashboardIcon,
    section: "sanctuary",
  },
  {
    label: "My Garden",
    href: "/garden",
    icon: GardenIcon,
    section: "sanctuary",
  },
  {
    label: "My Habits",
    href: "/habits",
    icon: HabitsIcon,
    section: "sanctuary",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: AnalyticsIcon,
    section: "sanctuary",
  },
  {
    label: "Focus Timer",
    href: "/focus",
    icon: FocusTimerIcon,
    section: "wellness",
  },
  {
    label: "Wellness Journal",
    href: "/journal",
    icon: JournalIcon,
    section: "wellness",
  },
  {
    label: "Challenges",
    href: "/challenges",
    icon: ChallengesIcon,
    section: "wellness",
  },
  {
    label: "Garden Shop",
    href: "/shop",
    icon: ShopIcon,
    section: "preferences",
  },
  {
    label: "Achievements",
    href: "/achievements",
    icon: AchievementsIcon,
    section: "preferences",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: SettingsIcon,
    section: "preferences",
  },
];

export const NAV_SECTIONS: Array<{
  id: NavItem["section"];
  title: string;
}> = [
  { id: "sanctuary", title: "Sanctuary" },
  { id: "wellness", title: "Wellness" },
  { id: "preferences", title: "Garden Life" },
];
