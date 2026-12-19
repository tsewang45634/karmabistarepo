import type { Trek } from "@/types";
import { photos } from "./photos";

/**
 * Trek packages. Only read through `src/services`.
 *
 * From Karma's guide submission (2026-12-18). Upper and Lower Mustang are Karma's
 * headline treks but only their durations were supplied, so everything else is
 * left out and listed in `pendingDetails` rather than invented.
 */
export const treks: Trek[] = [
  {
    id: "trek-upper-mustang",
    slug: "upper-mustang",
    name: "Upper Mustang Trek",
    region: "mustang",
    destination: "Upper Mustang, Nepal",
    summary:
      "Karma's home region: the high, dry valleys of the former Kingdom of Lo, in the rain shadow north of the Annapurna range.",
    overview: [
      "Upper Mustang is a high-altitude desert north of the Annapurna range, once the Kingdom of Lo. Karma was born in Mustang and leads this trek over 7 to 10 days.",
    ],
    duration: { minDays: 7, maxDays: 10 },
    activities: ["Trekking", "Culture"],
    bestSeasons: [],
    image: photos.upperMustangValley,
    itinerary: [],
    included: [],
    excluded: [],
    featured: true,
    pendingDetails: [
      "Day-by-day itinerary",
      "Start and end points",
      "Maximum altitude and difficulty",
      "Price, inclusions and best season",
    ],
  },
  {
    id: "trek-lower-mustang",
    slug: "lower-mustang",
    name: "Lower Mustang Trek",
    region: "mustang",
    destination: "Lower Mustang, Nepal",
    summary:
      "A shorter trek through the villages of Lower Mustang in the Kali Gandaki valley, led by a guide from the region.",
    overview: [
      "A 3 to 5 day trek in Lower Mustang, along the Kali Gandaki valley. Karma was born in Mustang and knows its villages well.",
    ],
    duration: { minDays: 3, maxDays: 5 },
    activities: ["Trekking", "Villages"],
    bestSeasons: [],
    image: photos.kagbeni,
    itinerary: [],
    included: [],
    excluded: [],
    featured: true,
    pendingDetails: [
      "Day-by-day itinerary",
      "Start and end points",
      "Maximum altitude and difficulty",
      "Price, inclusions and best season",
    ],
  },
  {
    id: "trek-ghorepani-poon-hill",
    slug: "ghorepani-poon-hill",
    name: "Ghorepani Poon Hill Trek",
    region: "annapurna",
    destination: "Annapurna Region, near Pokhara",
    summary:
      "One of Nepal's most popular short, beginner-friendly Himalayan treks, through rhododendron forest and hill villages just northwest of Pokhara.",
    overview: [
      "Ghorepani Poon Hill is one of Nepal's most popular short, beginner-friendly Himalayan hikes, in the Annapurna region just northwest of Pokhara.",
      "The trail stays mostly below the tree line and passes straight through active hill communities.",
    ],
    duration: { minDays: 4 },
    activities: ["Hiking", "Sunrise viewpoint"],
    maxAltitudeM: 3210,
    difficulty: "moderate",
    startPoint: "Pokhara",
    endPoint: "Pokhara (via Nayapul)",
    bestSeasons: ["autumn"],
    accommodation: "Lodges along the trail, at Ulleri and Ghorepani.",
    image: photos.poonHillDawn,
    itinerary: [
      {
        day: 1,
        title: "Drive from Pokhara to Nayapul, trek to Ulleri",
        description:
          "Drive about 1.5–2 hours from Pokhara to Nayapul (1,070 m) along the Baglung Highway. Cross the suspension bridge to Birethanti to register your ACAP permit and TIMS card, then follow the Modi Khola and Bhurungdi Khola rivers through Sudame and Hile to Tikhedhunga (1,540 m) for lunch. In the afternoon, climb the famous stone staircase of about 3,300 steps to Ulleri (around 500 m of ascent).",
        altitudeM: 2070,
        walkingHours: "1.5 hours drive, about 5 hours walking",
        accommodation: "lodge",
      },
      {
        day: 2,
        title: "Trek from Ulleri to Ghorepani",
        description:
          "A steady, scenic climb through ancient rhododendron and oak forest to the village of Ghorepani.",
        altitudeM: 2860,
        walkingHours: "6–7 hours",
        accommodation: "lodge",
      },
    ],
    included: [
      "Guide service",
      "Guide expenses",
      "Porter service",
      "Accommodation",
      "Meals",
      "Required permits",
      "Taxes",
      "Airport pickup",
      "Transportation",
    ],
    excluded: [
      "International flights",
      "Nepal visa",
      "Personal travel insurance",
      "Personal trekking equipment",
      "Additional drinks",
      "Emergency helicopter evacuation (unless explicitly covered)",
    ],
    pricing: {
      currency: "NPR",
      perPerson: 30000,
      groupSize: { min: 2, max: 5 },
      cancellationPolicy: "A 10% charge applies on cancellation.",
      notes: ["Estimated price."],
    },
    featured: true,
    pendingDetails: [
      "Itinerary for days 3 and 4 (Poon Hill sunrise and the return to Pokhara)",
      "Group price: the submission gives NPR 22,000–25,000 per group, below the per-person price",
    ],
  },
];
