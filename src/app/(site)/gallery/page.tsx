import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Mountain scenery, trekking trails, villages, monasteries and culture of the Nepal Himalaya.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments from the trail"
        description="Mountains, villages, monasteries and the people met along the way."
      />
      <Section>
        <Notice title="Coming in a later step">
          The photo grid and lightbox are built in a later step.
        </Notice>
      </Section>
    </>
  );
}
