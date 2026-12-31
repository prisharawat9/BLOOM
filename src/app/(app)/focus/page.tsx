import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Focus Timer · BLOOM",
};

export default function FocusPage() {
  return (
    <PlaceholderPage
      eyebrow="Wellness"
      title="Focus Timer"
      description="A calm Pomodoro timer designed to help you sink into deep study or restorative work sessions."
      badgeLabel="Placeholder"
      badgeTone="peach"
    />
  );
}
