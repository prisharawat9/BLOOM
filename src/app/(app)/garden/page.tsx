import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "My Garden · BLOOM",
};

export default function GardenPage() {
  return (
    <PlaceholderPage
      eyebrow="Sanctuary"
      title="My Garden"
      description="An interactive seasonal sanctuary where every completed habit nourishes new leaves, buds, and blossoms."
      badgeLabel="Placeholder"
      badgeTone="sage"
    />
  );
}
