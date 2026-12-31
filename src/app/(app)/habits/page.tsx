import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "My Habits · BLOOM",
};

export default function HabitsPage() {
  return (
    <PlaceholderPage
      eyebrow="Sanctuary"
      title="My Habits"
      description="Create, organize, and check off your daily routines—with gentle recovery support whenever life gets busy."
      badgeLabel="Placeholder"
      badgeTone="muted"
    />
  );
}
