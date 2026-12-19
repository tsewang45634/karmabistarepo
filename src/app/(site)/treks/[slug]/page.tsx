import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTrekBySlug, getTrekSlugs } from "@/services/trekService";
import { PageHeader } from "@/components/ui/PageHeader";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";
import { TrekDetailSkeleton } from "@/components/treks/TrekDetailSkeleton";
import { formatAltitude, formatDifficulty, formatDuration, formatPrice } from "@/utils/format";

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
  return { title: trek.name, description: trek.summary };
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
  const trek = await getTrekBySlug(slug);
  if (!trek) notFound();

  return (
    <>
      <PageHeader
        eyebrow={trek.destination}
        title={trek.name}
        description={[
          formatDuration(trek.duration),
          trek.maxAltitudeM && `max ${formatAltitude(trek.maxAltitudeM)}`,
          trek.difficulty && formatDifficulty(trek.difficulty),
          trek.pricing &&
            `from ${formatPrice(trek.pricing.perPerson, trek.pricing.currency)} per person`,
        ]
          .filter(Boolean)
          .join(" · ")}
      />
      <Section>
        <Notice title="Coming in a later step">
          The full trek layout (gallery header, itinerary, inclusions, pricing and enquiry box) is
          built in a later step.
          {trek.isSample && " This trek uses sample data."}
        </Notice>
        {trek.pendingDetails && trek.pendingDetails.length > 0 && (
          <Notice title="Still needed from the guide" className="mt-6">
            <ul className="list-disc space-y-1 pl-5">
              {trek.pendingDetails.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Notice>
        )}
      </Section>
    </>
  );
}
