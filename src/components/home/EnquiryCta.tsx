import Image from "next/image";
import type { ImageAsset } from "@/types";
import { contactLinks, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { buttonClasses, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, MailIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/icons";

/** Closing call to action on a photo, followed by the contact details. */
export function EnquiryCta({ image }: { image: ImageAsset }) {
  const contacts = [
    {
      icon: <WhatsAppIcon className="size-5" />,
      label: "WhatsApp",
      value: siteConfig.contact.whatsappDisplay,
      href: contactLinks.whatsapp,
      external: true,
    },
    {
      icon: <MailIcon className="size-5" />,
      label: "Email",
      value: siteConfig.contact.email,
      href: contactLinks.email,
    },
    { icon: <MapPinIcon className="size-5" />, label: "Based in", value: siteConfig.location },
  ];

  return (
    <section aria-labelledby="cta-title" className="bg-white pb-20 sm:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-20 text-center sm:px-12 sm:py-28">
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1200px) 1150px, 100vw"
            className="-z-20 object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
          <h2
            id="cta-title"
            className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl"
          >
            Ready to walk Mustang?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Tell Karma your dates and group size, and get a personal reply with a suggested
            itinerary.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="light" size="lg">
              Send an enquiry
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline-light", size: "lg" })}
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <ul id="contact" aria-label="Contact details" className="mt-5 grid gap-5 md:grid-cols-3">
          {contacts.map((c) => {
            const body = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-ink-600">{c.label}</span>
                  <span className="block break-words font-semibold text-ink-950">{c.value}</span>
                </span>
              </>
            );
            const cls = "flex items-center gap-4 rounded-3xl bg-sand-50 p-6 ring-1 ring-sand-200";
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${cls} transition-colors hover:bg-sand-100`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
