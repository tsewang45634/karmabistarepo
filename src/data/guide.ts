import type { GuideProfile, ServiceCategory } from "@/types";

/** Service groups, in display order (About page and homepage). */
export const serviceCategories: { id: ServiceCategory; title: string }[] = [
  { id: "style", title: "Ways to trek" },
  { id: "team", title: "Your trekking team" },
  { id: "logistics", title: "Arranged for you" },
  { id: "experiences", title: "Along the way" },
];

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
    { name: "Professional trekking guide", included: true, category: "team" },
    { name: "Assistant guide arrangement", included: true, category: "team" },
    { name: "Porter arrangement", included: true, category: "team" },
    { name: "Accommodation arrangements", included: true, category: "logistics" },
    { name: "Transportation", included: true, category: "logistics" },
    { name: "Airport pickup and drop-off", included: true, category: "logistics" },
    { name: "Trekking permits assistance", included: true, category: "logistics" },
    { name: "Equipment rental arrangement", included: true, category: "logistics" },
    { name: "Camping arrangements", included: true, category: "logistics" },
    { name: "Cultural sightseeing", included: true, category: "experiences" },
    { name: "Photography assistance", included: true, category: "experiences" },
    { name: "Private trekking", included: true, category: "style" },
    { name: "Group trekking", included: true, category: "style" },
    { name: "Customised trekking packages", included: true, category: "style" },
    { name: "Local community experiences", included: true, category: "experiences" },
  ],
  availableMonths: ["Feb", "Mar", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  safety: { satellitePhone: true },
};
