import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Settings · BLOOM",
};

export default function SettingsPage() {
  return (
    <PlaceholderPage
      eyebrow="Garden Life"
      title="Settings"
      description="Manage your profile, preferred season, gentle recovery preferences, and notification reminders."
      badgeLabel="Placeholder"
      badgeTone="outline"
    />
  );
}
