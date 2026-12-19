import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { getGuideProfile } from "@/services/guideService";
import { getTreks } from "@/services/trekService";
import { PhotoHeader } from "@/components/ui/PhotoHeader";
import { AboutIntro } from "@/components/about/AboutIntro";
import { RegionsGuided } from "@/components/about/RegionsGuided";
import { ServicesByCategory } from "@/components/about/ServicesByCategory";
import { SafetyPreparation } from "@/components/about/SafetyPreparation";
import { EnquiryCta } from "@/components/home/EnquiryCta";

export const metadata: Metadata = {
  title: "About Karma",
  description:
    "Meet Karma, a trekking guide born in Mustang and guiding travellers since 2019: languages, regions, services and how every trek is kept safe.",
};

export default async function AboutPage() {
  const [guide, treks] = await Promise.all([getGuideProfile(), getTreks()]);

  return (
    <>
      <PhotoHeader
        size="md"
        image={photos.mustangTrekkers}
        above={<span className="font-semibold uppercase tracking-[0.18em]">About</span>}
        title={`Meet ${guide.name}`}
        subtitle={guide.headline}
        lead={guide.shortBio}
      />
      <AboutIntro guide={guide} />
      <RegionsGuided
        regions={guide.regionsCovered}
        treks={treks}
        treksCompleted={guide.treksCompleted}
      />
      <ServicesByCategory services={guide.services} />
      <SafetyPreparation guide={guide} />
      <EnquiryCta image={photos.upperMustangRidges} />
    </>
  );
}
