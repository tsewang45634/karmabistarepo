import type { TrekPricing } from "@/types";
import { contactLinks } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { formatPrice } from "@/utils/format";

type Props = { trekName: string; pricing?: TrekPricing; enquiryHref: string };

/** Price and enquiry box. Shows "Price on request" when no price has been confirmed. */
export function TrekPriceCard({ trekName, pricing, enquiryHref }: Props) {
  const whatsappHref = `${contactLinks.whatsapp}?text=${encodeURIComponent(
    `Namaste Karma, I have a question about the ${trekName}.`,
  )}`;

  return (
    <div className="rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.18)] ring-1 ring-sand-200">
      {pricing ? (
        <>
          <p className="text-sm text-ink-600">From</p>
          <p className="mt-0.5 font-display text-4xl font-semibold tracking-[-0.035em] text-ink-950">
            {formatPrice(pricing.perPerson, pricing.currency)}
          </p>
          <p className="mt-1 text-sm text-ink-600">
            per person
            {pricing.groupSize && ` · groups of ${pricing.groupSize.min}–${pricing.groupSize.max}`}
          </p>
          {(pricing.notes?.length || pricing.cancellationPolicy) && (
            <ul className="mt-5 space-y-1.5 border-t border-sand-200 pt-5 text-sm text-ink-600">
              {pricing.notes?.map((note) => (
                <li key={note}>{note}</li>
              ))}
              {pricing.cancellationPolicy && <li>{pricing.cancellationPolicy}</li>}
            </ul>
          )}
        </>
      ) : (
        <>
          <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink-950">
            Price on request
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            Karma will quote for your dates, route and group size.
          </p>
        </>
      )}

      <ButtonLink href={enquiryHref} size="lg" className="mt-6 w-full">
        Enquire about this trek
        <ArrowRightIcon className="size-4" />
      </ButtonLink>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-forest-700 transition-colors hover:bg-forest-100"
      >
        <WhatsAppIcon className="size-5" />
        Ask a question on WhatsApp
      </a>
    </div>
  );
}
