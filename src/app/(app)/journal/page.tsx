import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Wellness Journal · BLOOM",
};

export default function JournalPage() {
  return (
    <PlaceholderPage
      eyebrow="Wellness"
      title="Wellness Journal"
      description="A quiet, private space to track your mood, capture reflections, and notice what helps you flourish."
      badgeLabel="Placeholder"
      badgeTone="blush"
    />
  );
}
