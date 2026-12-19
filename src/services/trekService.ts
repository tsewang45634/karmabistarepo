import { regions } from "@/data/regions";
import { treks } from "@/data/treks";
import type { RegionInfo, Trek, TrekSummary } from "@/types";

/**
 * Trek data access.
 *
 * The only place pages read trek data from. Today it reads local sample data;
 * later each function becomes a request to the NestJS API
 * (e.g. GET /api/treks, GET /api/treks/:slug) with the same return types.
 */

function toSummary(trek: Trek): TrekSummary {
  return {
    id: trek.id,
    slug: trek.slug,
    name: trek.name,
    destination: trek.destination,
    region: trek.region,
    summary: trek.summary,
    duration: trek.duration,
    activities: trek.activities,
    maxAltitudeM: trek.maxAltitudeM,
    difficulty: trek.difficulty,
    bestSeasons: trek.bestSeasons,
    image: trek.image,
    pricing: trek.pricing,
    featured: trek.featured,
    isSample: trek.isSample,
    hasItinerary: trek.itinerary.length > 0,
  };
}

export async function getTreks(): Promise<TrekSummary[]> {
  return treks.map(toSummary);
}

export async function getFeaturedTreks(): Promise<TrekSummary[]> {
  return treks.filter((t) => t.featured).map(toSummary);
}

export async function getTrekBySlug(slug: string): Promise<Trek | null> {
  return treks.find((t) => t.slug === slug) ?? null;
}

export async function getTrekSlugs(): Promise<string[]> {
  return treks.map((t) => t.slug);
}

/** Treks grouped by region, in the order regions are listed. Regions with no treks are left out. */
export async function getTreksByRegion(): Promise<{ region: RegionInfo; treks: TrekSummary[] }[]> {
  return regions
    .map((region) => ({
      region,
      treks: treks.filter((t) => t.region === region.region).map(toSummary),
    }))
    .filter((group) => group.treks.length > 0);
}
