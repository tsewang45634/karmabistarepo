/**
 * Site-wide settings. Business name chosen 2026-12-19; guide details from
 * Karma's guide submission (2026-12-18).
 * Edit here to change the name, description or contact details everywhere.
 */
export const siteConfig = {
  /** Short brand name: logo, page titles. */
  name: "Himalayan Lion",
  /** Second line of the logo. */
  brandLine: "Tours & Trekking",
  /** Full registered company name: footer and legal text. */
  legalName: "Himalayan Lion Tours & Trekking Pvt. Ltd.",
  description:
    "Himalayan Lion Tours & Trekking: private and small-group treks in Upper and Lower Mustang and the Annapurna region, led by Karma, a guide from Mustang guiding travellers since 2019.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Kathmandu, Nepal",
  // Public contact details, approved for display. The phone and emergency contact
  // from the guide submission stay private and do not belong here.
  contact: {
    /** Who enquiries are addressed to ("Namaste Karma"). */
    name: "Karma",
    email: "karma.d.bista500@gmail.com",
    /** International format, digits only, used for wa.me links. */
    whatsapp: "9779843804385",
    whatsappDisplay: "+977 984 380 4385",
  },
  social: [] as { label: string; href: string }[],
} as const;

export const contactLinks = {
  whatsapp: `https://wa.me/${siteConfig.contact.whatsapp}`,
  email: `mailto:${siteConfig.contact.email}`,
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Treks", href: "/treks" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta: NavItem = { label: "Plan your trek", href: "/contact" };
