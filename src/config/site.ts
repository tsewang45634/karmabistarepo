/**
 * Site-wide settings, from Karma's guide submission (2026-12-18).
 * Edit here to change the name, description or contact details everywhere.
 */
export const siteConfig = {
  name: "Karma",
  brandLine: "Mustang Trekking Guide",
  description:
    "Trekking guide from Mustang, guiding travellers since 2019. Private and small-group treks in Upper and Lower Mustang and the Annapurna region.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Kathmandu, Nepal",
  // Public contact details, approved for display. The phone and emergency contact
  // from the guide submission stay private and do not belong here.
  contact: {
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
