import Link from "next/link";
import { contactLinks, mainNav, primaryCta, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { MailIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getGuideProfile } from "@/services/guideService";
import { getTreks } from "@/services/trekService";
import { Logo } from "./Logo";

export async function Footer() {
  const [guide, treks] = await Promise.all([getGuideProfile(), getTreks()]);

  return (
    <footer className="bg-forest-950 text-sand-100">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo onDark />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-sand-100/75">
            {siteConfig.description}
          </p>
          <ButtonLink href={primaryCta.href} variant="light" size="sm" className="mt-8">
            {primaryCta.label}
          </ButtonLink>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sand-100/85 hover:text-sand-50 focus-visible:outline-sand-50"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">
            Treks
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {treks.map((trek) => (
              <li key={trek.slug}>
                <Link
                  href={`/treks/${trek.slug}`}
                  className="text-sand-100/85 hover:text-sand-50 focus-visible:outline-sand-50"
                >
                  {trek.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">
            Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm text-sand-100/85">
            <li className="flex items-start gap-3">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-sand-300" />
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand-50 hover:underline hover:underline-offset-4 focus-visible:outline-sand-50"
              >
                WhatsApp {siteConfig.contact.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MailIcon className="mt-0.5 size-4 shrink-0 text-sand-300" />
              <a
                href={contactLinks.email}
                className="break-all hover:text-sand-50 hover:underline hover:underline-offset-4 focus-visible:outline-sand-50"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-sand-300" />
              <span>{siteConfig.location}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-sand-50/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-sand-100/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.legalName}. All rights reserved.</p>
          <p>
            Guiding since {guide.guidingSince} · {siteConfig.location} · Photos from Unsplash
            contributors, credited on each photo
          </p>
        </Container>
      </div>
    </footer>
  );
}
