import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTrekBySlug, getTrekSlugs, getTreks } from "@/services/trekService";
import { Container } from "@/components/ui/Container";
import { TrekCard } from "@/components/treks/TrekCard";
import { TrekDetailSkeleton } from "@/components/treks/TrekDetailSkeleton";
import { TrekHero } from "@/components/treks/TrekHero";
import { TrekFacts } from "@/components/treks/TrekFacts";
import { DetailSection } from "@/components/treks/DetailSection";
import { TrekItinerary } from "@/components/treks/TrekItinerary";
import { TrekInclusions } from "@/components/treks/TrekInclusions";
import { TrekPriceCard } from "@/components/treks/TrekPriceCard";
import { TrekMobileBar } from "@/components/treks/TrekMobileBar";
import { ContentToConfirm } from "@/components/treks/ContentToConfirm";
import { trekEnquiryHref } from "@/utils/enquiryMessage";

export async function generateStaticParams() {
  const slugs = await getTrekSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/treks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trek = await getTrekBySlug(slug);
  // Unknown slugs: with Cache Components the response has already started streaming (HTTP 200),
  // so Next.js adds <meta name="robots" content="noindex"> instead of a 404 status.
  if (!trek) return { title: "Trek not found" };
  return {
    title: trek.name,
    description: trek.summary,
    openGraph: {
      title: trek.name,
      description: trek.summary,
      images: [{ url: trek.image.src, alt: trek.image.alt }],
    },
  };
}

/*
 * `params` is read inside <Suspense> so every trek link shares one prefetched
 * shell (Next.js "instant navigation"). Direct visits still get fully
 * prerendered HTML for each slug from generateStaticParams.
 */
export default function TrekDetailPage({ params }: PageProps<"/treks/[slug]">) {
  return (
    <Suspense fallback={<TrekDetailSkeleton />}>
      <TrekDetail params={params} />
    </Suspense>
  );
}

async function TrekDetail({ params }: { params: PageProps<"/treks/[slug]">["params"] }) {
  const { slug } = await params;
  const [trek, allTreks] = await Promise.all([getTrekBySlug(slug), getTreks()]);
  if (!trek) notFound();

  const enquiryHref = trekEnquiryHref(trek.slug);
  const otherTreks = allTreks.filter((t) => t.slug !== trek.slug);

  return (
    <div>
      <TrekHero
        name={trek.name}
        region={trek.region}
        destination={trek.destination}
        summary={trek.summary}
        image={trek.image}
      />

      <Container className="py-12 sm:py-16">
        <TrekFacts
          duration={trek.duration}
          maxAltitudeM={trek.maxAltitudeM}
          difficulty={trek.difficulty}
          bestSeasons={trek.bestSeasons}
          startPoint={trek.startPoint}
          endPoint={trek.endPoint}
        />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="space-y-16 sm:space-y-20">
            <ContentToConfirm items={trek.pendingDetails} />

            <DetailSection id="overview" title="Overview">
              <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-ink-800">
                {trek.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </DetailSection>

            <DetailSection id="itinerary" title="Day by day">
              <TrekItinerary
                days={trek.itinerary}
                duration={trek.duration}
                enquiryHref={enquiryHref}
              />
            </DetailSection>

            {trek.accommodation && (
              <DetailSection id="accommodation" title="Where you stay">
                <p className="max-w-2xl text-lg leading-relaxed text-ink-800">
                  {trek.accommodation}
                </p>
              </DetailSection>
            )}

            <DetailSection id="included" title="What's included">
              <TrekInclusions included={trek.included} excluded={trek.excluded} />
            </DetailSection>
          </div>

          <aside aria-label="Price and enquiry" className="hidden lg:block">
            <div className="sticky top-28">
              <TrekPriceCard
                trekName={trek.name}
                pricing={trek.pricing}
                enquiryHref={enquiryHref}
              />
            </div>
          </aside>
        </div>

        {/* Phones and tablets: the price box sits at the end of the content. */}
        <div id="price" className="mt-16 scroll-mt-28 lg:hidden">
          <TrekPriceCard trekName={trek.name} pricing={trek.pricing} enquiryHref={enquiryHref} />
        </div>
      </Container>

      {otherTreks.length > 0 && (
        <section
          aria-labelledby="more-treks-title"
          className="border-t border-sand-200 bg-white py-16 sm:py-24"
        >
          <Container>
            <h2
              id="more-treks-title"
              className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
            >
              More treks with Karma
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherTreks.map((t) => (
                <li key={t.id} className="flex">
                  <TrekCard trek={t} className="w-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <TrekMobileBar pricing={trek.pricing} enquiryHref={enquiryHref} />
    </div>
  );
}
