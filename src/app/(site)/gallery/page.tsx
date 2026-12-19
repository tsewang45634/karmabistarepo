import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { galleryCategories } from "@/data/gallery";
import { getGallery } from "@/services/galleryService";
import { Container } from "@/components/ui/Container";
import { PhotoHeader } from "@/components/ui/PhotoHeader";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { EnquiryCta } from "@/components/home/EnquiryCta";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Trails, mountains, villages, monasteries and culture of Mustang and the Annapurna region.",
};

export default async function GalleryPage() {
  const images = await getGallery();

  return (
    <>
      <PhotoHeader
        size="md"
        image={photos.loManthangMonastery}
        above={<span className="font-semibold uppercase tracking-[0.18em]">Gallery</span>}
        title="Along the trail"
        lead="Trails, mountains, villages, monasteries and festivals of Mustang and the Annapurna foothills."
      />
      <section aria-label="Photos" className="py-12 sm:py-16">
        <Container>
          <GalleryBrowser images={images} categories={galleryCategories} />
          <p className="mt-8 text-sm text-ink-600">
            Photos by independent photographers on Unsplash, shown until Karma&apos;s own photos are
            added. Open a photo to see its credit.
          </p>
        </Container>
      </section>
      <EnquiryCta image={photos.upperMustangValley} />
    </>
  );
}
