import type { GuideProfile } from "@/types";

/**
 * Guide profile, from Karma's guide submission (updated 2026-12-18).
 *
 * Only public details belong here. The submission marks its contact details,
 * legal name and emergency contact as private, so they are deliberately left out.
 *
 * The biography is lightly edited for English from Karma's own words; confirm
 * the wording with Karma before launch.
 */
export const guide: GuideProfile = {
  name: "Karma",
  headline: "Upper Mustang trekking guide",
  shortBio:
    "Born in a remote Himalayan village in Mustang, Karma has guided travellers since 2019.",
  biography: [
    "I'm originally from a remote Himalayan village in Mustang. I have been guiding travellers since 2019, and travelling and trekking are what I love most.",
  ],
  hometown: "Mustang, Nepal",
  baseLocation: "Boudha, Kathmandu",
  guidingSince: 2019,
  languages: ["English", "Nepali", "Hindi", "Tibetan"],
  highestAltitudeM: 5540,
  regionsCovered: [
    {
      region: "mustang",
      name: "Mustang",
      routes: ["Upper Mustang", "Lower Mustang", "Rangchung Cave"],
    },
    {
      region: "annapurna",
      name: "Annapurna",
      routes: ["Ghorepani Poon Hill"],
    },
  ],
  treksCompleted: ["Upper Mustang (7–10 days)", "Lower Mustang (3–5 days)"],
  // None supplied yet (e.g. guide licence, first-aid training).
  qualifications: [],
  services: [
    { name: "Professional trekking guide", included: true },
    { name: "Assistant guide arrangement", included: true },
    { name: "Porter arrangement", included: true },
    { name: "Accommodation arrangements", included: true },
    { name: "Transportation", included: true },
    { name: "Airport pickup and drop-off", included: true },
    { name: "Trekking permits assistance", included: true },
    { name: "Equipment rental arrangement", included: true },
    { name: "Camping arrangements", included: true },
    { name: "Cultural sightseeing", included: true },
    { name: "Photography assistance", included: true },
    { name: "Private trekking", included: true },
    { name: "Group trekking", included: true },
    { name: "Customised trekking packages", included: true },
    { name: "Local community experiences", included: true },
  ],
  availableMonths: ["Feb", "Mar", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  safety: { satellitePhone: true },
};
