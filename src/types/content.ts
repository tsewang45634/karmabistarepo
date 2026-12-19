import type { ImageAsset, Region } from "./trek";

export type Month =
  "Jan" | "Feb" | "Mar" | "Apr" | "May" | "Jun" | "Jul" | "Aug" | "Sep" | "Oct" | "Nov" | "Dec";

export interface RegionCovered {
  region: Region;
  name: string;
  routes: string[];
}

/** A trekking region, as introduced on the Treks page. */
export interface RegionInfo {
  region: Region;
  name: string;
  description: string;
  image: ImageAsset;
}

export type ServiceCategory = "style" | "team" | "logistics" | "experiences";

export interface GuideService {
  name: string;
  included: boolean;
  /** Grouping on the About page. */
  category: ServiceCategory;
}

/** Public guide profile. Private details (legal name, phone, emergency contact) never go here. */
export interface GuideProfile {
  /** Public display name. */
  name: string;
  headline: string;
  portrait?: ImageAsset;
  shortBio: string;
  biography: string[];
  hometown: string;
  baseLocation: string;
  guidingSince: number;
  languages: string[];
  highestAltitudeM: number;
  regionsCovered: RegionCovered[];
  treksCompleted: string[];
  qualifications: string[];
  services: GuideService[];
  availableMonths: Month[];
  safety: { satellitePhone: boolean };
}

export interface Destination {
  id: string;
  region: Region;
  name: string;
  summary: string;
  image: ImageAsset;
}

export type GalleryCategory = "trekking" | "mountains" | "culture" | "villages" | "monasteries";

export interface GalleryImage extends ImageAsset {
  id: string;
  category: GalleryCategory;
  caption?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  country: string;
  trekName: string;
  quote: string;
  /** Placeholder testimonials must be displayed as such. */
  isPlaceholder: boolean;
}
