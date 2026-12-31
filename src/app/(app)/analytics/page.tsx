import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Analytics · BLOOM",
};

export default function AnalyticsPage() {
  return (
    <PlaceholderPage
      eyebrow="Sanctuary"
      title="Analytics"
      description="Thoughtful visual insights into your consistency, rhythm across seasons, and overall wellbeing trends."
      badgeLabel="Placeholder"
      badgeTone="lavender"
    />
  );
}
