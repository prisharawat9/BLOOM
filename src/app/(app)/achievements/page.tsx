import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Achievements · BLOOM",
};

export default function AchievementsPage() {
  return (
    <PlaceholderPage
      eyebrow="Garden Life"
      title="Achievements"
      description="Celebrate quiet milestones, blooming collections, and mindful consistency as your garden matures."
      badgeLabel="Placeholder"
      badgeTone="lavender"
    />
  );
}
