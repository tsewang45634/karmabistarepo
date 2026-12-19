import type { RegionInfo } from "@/types";
import { photos } from "./photos";

/**
 * Regions shown on the homepage and Treks page, in display order. Only read through `src/services`.
 * Descriptions are general geography, not claims about Karma's services.
 */
export const regions: RegionInfo[] = [
  {
    region: "mustang",
    name: "Mustang",
    description:
      "Karma's home region. High, dry valleys in the rain shadow north of the Annapurna range, following the Kali Gandaki river towards the walled city of Lo Manthang.",
    image: photos.prayerFlagCairn,
  },
  {
    region: "annapurna",
    name: "Annapurna",
    description:
      "Forested hill country northwest of Pokhara: stone-stepped trails, rhododendron forest and village lodges beneath the Annapurna and Dhaulagiri ranges.",
    image: photos.poonHillSteps,
  },
];
