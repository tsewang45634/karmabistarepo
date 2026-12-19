import type { GalleryCategory, GalleryImage, ImageAsset } from "@/types";
import { photos } from "./photos";

/** Filter labels, in display order. */
export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "trekking", label: "On the trail" },
  { id: "mountains", label: "Mountains" },
  { id: "villages", label: "Villages" },
  { id: "culture", label: "Culture" },
  { id: "monasteries", label: "Monasteries" },
];

/**
 * PLACEHOLDER: free Unsplash photos (see photos.ts) until Karma's own arrive.
 * Order is the display order for "All"; categories are mixed for variety.
 */
export const gallery: GalleryImage[] = (
  [
    ["upperMustangRidges", photos.upperMustangRidges, "mountains"],
    ["mustangTrekkers", photos.mustangTrekkers, "trekking"],
    ["loManthangMonastery", photos.loManthangMonastery, "monasteries"],
    ["marpha", photos.marpha, "villages"],
    ["tijiFestival", photos.tijiFestival, "culture"],
    ["poonHillDawn", photos.poonHillDawn, "mountains"],
    ["poonHillForestBridge", photos.poonHillForestBridge, "trekking"],
    ["kagbeni", photos.kagbeni, "villages"],
    ["mustangPrayerFlags", photos.mustangPrayerFlags, "culture"],
    ["skyCaves", photos.skyCaves, "culture"],
    ["horseTrail", photos.horseTrail, "trekking"],
    ["mustangStupa", photos.mustangStupa, "monasteries"],
    ["loManthangCliffs", photos.loManthangCliffs, "mountains"],
    ["yakLane", photos.yakLane, "villages"],
    ["poonHillSteps", photos.poonHillSteps, "trekking"],
    ["prayerFlagCairn", photos.prayerFlagCairn, "mountains"],
    ["upperMustangVillage", photos.upperMustangVillage, "villages"],
    ["kaliGandakiBridge", photos.kaliGandakiBridge, "trekking"],
    ["mustangGoldenCliff", photos.mustangGoldenCliff, "mountains"],
    ["ghorepaniSignpost", photos.ghorepaniSignpost, "trekking"],
    ["upperMustangValley", photos.upperMustangValley, "mountains"],
  ] satisfies [string, ImageAsset, GalleryCategory][]
).map(([id, image, category]) => ({ ...image, id, category }));
