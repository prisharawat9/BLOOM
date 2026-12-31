import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Challenges · BLOOM",
};

export default function ChallengesPage() {
  return (
    <PlaceholderPage
      eyebrow="Wellness"
      title="Challenges"
      description="Join supportive personal and community challenges to cultivate steady habits together across each season."
      badgeLabel="Placeholder"
      badgeTone="sage"
    />
  );
}
