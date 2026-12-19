import { photos } from "@/data/photos";
import { getGuideProfile } from "@/services/guideService";
import { getFeaturedTreks } from "@/services/trekService";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { FeaturedTreks } from "@/components/home/FeaturedTreks";
import { WhyKarma } from "@/components/home/WhyKarma";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { EnquiryCta } from "@/components/home/EnquiryCta";

export default async function HomePage() {
  const [guide, treks] = await Promise.all([getGuideProfile(), getFeaturedTreks()]);

  return (
    <>
      <Hero
        image={photos.upperMustangRidges}
        title="Mustang, up close."
        subtitle={`Private and small-group treks with ${guide.name}, a guide born in Mustang and guiding travellers since ${guide.guidingSince}.`}
        treks={treks}
        months={guide.availableMonths}
      />
      <Intro
        statement="Walk slower. See further."
        title="More than a route"
        body="Treks shaped around you: your pace, your dates and the villages, monasteries and caves you want to see along the way."
        highlights={[
          { label: "Mountain trails", image: photos.mustangTrekkers },
          { label: "Mustang culture", image: photos.mustangStupa },
          { label: "Sky caves", image: photos.skyCaves },
        ]}
      />
      <FeaturedTreks treks={treks} />
      <WhyKarma guide={guide} image={photos.loManthangCliffs} />
      <ServicesOverview services={guide.services} />
      <GalleryPreview
        images={[photos.marpha, photos.yakLane, photos.upperMustangVillage, photos.kagbeni]}
      />
      <Testimonials />
      <EnquiryCta image={photos.mustangGoldenCliff} />
    </>
  );
}
