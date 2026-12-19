import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { contactLinks, siteConfig } from "@/config/site";
import { getGuideProfile } from "@/services/guideService";
import { getTreks } from "@/services/trekService";
import { Container } from "@/components/ui/Container";
import { PhotoHeader } from "@/components/ui/PhotoHeader";
import { photos } from "@/data/photos";
import { MailIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PrefilledEnquiryForm } from "@/components/contact/PrefilledEnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Booking Enquiry",
  description:
    "Send Karma a trekking enquiry: your dates, group size and the Mustang or Annapurna trek you have in mind.",
};

export default async function ContactPage() {
  const [guide, allTreks] = await Promise.all([getGuideProfile(), getTreks()]);
  const treks = allTreks.map(({ slug, name }) => ({ slug, name }));
  const months = guide.availableMonths;

  return (
    <>
      <PhotoHeader
        size="sm"
        image={photos.upperMustangVillage}
        above={<span className="font-semibold uppercase tracking-[0.18em]">Contact</span>}
        title="Plan your trek"
        lead="Tell Karma your dates, group size and the trek you have in mind, and get a personal reply with a suggested itinerary."
      />

      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
        <section
          aria-label="Booking enquiry form"
          className="rounded-3xl bg-white p-6 ring-1 ring-sand-200 sm:p-10"
        >
          {/* The static page includes the plain form; the version that reads
              ?trek=&month=&travellers= from the homepage replaces it in the browser. */}
          <Suspense fallback={<EnquiryForm treks={treks} months={months} />}>
            <PrefilledEnquiryForm treks={treks} months={months} />
          </Suspense>
        </section>

        <aside aria-labelledby="direct-title" className="space-y-5">
          <div className="rounded-3xl bg-forest-900 p-7 text-sand-50">
            <h2
              id="direct-title"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-white"
            >
              Prefer to talk directly?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-sand-50/80">
              Message Karma on WhatsApp or by email. Questions are welcome before you decide.
            </p>
            <ul className="mt-6 space-y-3">
              <DirectLink
                href={contactLinks.whatsapp}
                external
                icon={<WhatsAppIcon className="size-5" />}
                label="WhatsApp"
                value={siteConfig.contact.whatsappDisplay}
              />
              <DirectLink
                href={contactLinks.email}
                icon={<MailIcon className="size-5" />}
                label="Email"
                value={siteConfig.contact.email}
              />
              <li className="flex items-center gap-3 rounded-2xl p-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <MapPinIcon className="size-5" />
                </span>
                <span className="text-sm">
                  <span className="block text-sand-50/70">Based in</span>
                  <span className="font-semibold">{siteConfig.location}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-sand-100 p-7">
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em]">
              What happens next
            </h2>
            <ol className="mt-4 space-y-4 text-sm text-ink-800">
              {[
                "Fill in the form and review your enquiry.",
                "Send it to Karma on WhatsApp or by email, with your details already written in.",
                "Karma replies personally with a suggested itinerary and price.",
              ].map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-forest-900 text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </Container>
    </>
  );
}

function DirectLink({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-white/10 focus-visible:outline-white"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
          {icon}
        </span>
        <span className="min-w-0 text-sm">
          <span className="block text-sand-50/70">{label}</span>
          <span className="block break-words font-semibold">{value}</span>
        </span>
      </a>
    </li>
  );
}
