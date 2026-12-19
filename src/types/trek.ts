/**
 * Trek domain types.
 *
 * These are shaped like the DTOs a future NestJS API will return, so that
 * swapping sample data for API calls in `src/services` needs no component changes.
 */

export type Difficulty = "easy" | "moderate" | "challenging" | "strenuous";

export type Season = "spring" | "summer" | "autumn" | "winter";

export type Region = "everest" | "annapurna" | "langtang" | "manaslu" | "mustang" | "other";

export type Accommodation = "hotel" | "teahouse" | "lodge" | "camping";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Photographer and licence, e.g. "ashok acharya / Unsplash". Required for stock photos. */
  credit?: string;
  /** Link to the photo's source page, for attribution. */
  creditUrl?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  /** Overnight altitude in metres, if relevant. */
  altitudeM?: number;
  walkingHours?: string;
  accommodation?: Accommodation;
  meals?: string;
}

export type Currency = "NPR" | "USD";

export interface TrekPricing {
  currency: Currency;
  /** Estimated "from" price per person. */
  perPerson: number;
  groupSize?: { min: number; max: number };
  cancellationPolicy?: string;
  notes?: string[];
}

export interface TrekDuration {
  minDays: number;
  /** Set when the trek can be shortened or extended, e.g. 7–10 days. */
  maxDays?: number;
}

/**
 * Optional fields are ones the guide has not supplied yet for every trek.
 * Pages show what is known and never invent the rest.
 */
export interface Trek {
  id: string;
  slug: string;
  name: string;
  region: Region;
  /** Short destination label shown on cards, e.g. "Annapurna Region, near Pokhara". */
  destination: string;
  summary: string;
  overview: string[];
  duration: TrekDuration;
  /** Short activity tags for cards, e.g. ["Trekking", "Culture"]. */
  activities: string[];
  maxAltitudeM?: number;
  difficulty?: Difficulty;
  startPoint?: string;
  endPoint?: string;
  bestSeasons: Season[];
  accommodation?: string;
  image: ImageAsset;
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  pricing?: TrekPricing;
  featured?: boolean;
  /** True while the content is sample data that has not been verified by the guide. */
  isSample?: boolean;
  /** Details the guide still has to supply or confirm before the trek page is final. */
  pendingDetails?: string[];
}

/** What a trek package card needs. */
export type TrekSummary = Pick<
  Trek,
  | "id"
  | "slug"
  | "name"
  | "destination"
  | "region"
  | "summary"
  | "duration"
  | "activities"
  | "maxAltitudeM"
  | "difficulty"
  | "bestSeasons"
  | "image"
  | "pricing"
  | "featured"
  | "isSample"
> & {
  /** False while the day-by-day itinerary is still to come ("Itinerary on request"). */
  hasItinerary: boolean;
};
