import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard · BLOOM",
  description:
    "Your daily botanical wellness overview, habits, streaks, and seasonal garden preview.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
