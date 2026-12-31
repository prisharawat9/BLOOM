import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";

export const metadata: Metadata = {
  title: "Garden Shop · BLOOM",
};

export default function ShopPage() {
  return (
    <PlaceholderPage
      eyebrow="Garden Life"
      title="Garden Shop"
      description="Spend coins earned from healthy routines on botanical species, cozy garden accents, pots, and seasonal themes."
      badgeLabel="Placeholder"
      badgeTone="peach"
    />
  );
}
