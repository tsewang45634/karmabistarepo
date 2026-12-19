import type { TrekPricing } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice } from "@/utils/format";

/**
 * Phones and tablets: price and enquiry button pinned to the bottom of the screen.
 * Sticky, not fixed: placed last in the trek page, it rides along while the trek
 * content scrolls and settles at the end, so it never covers the footer.
 */
export function TrekMobileBar({
  pricing,
  enquiryHref,
}: {
  pricing?: TrekPricing;
  enquiryHref: string;
}) {
  return (
    <div className="sticky bottom-0 z-30 border-t border-sand-200 bg-white/95 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-site items-center justify-between gap-4">
        <p className="text-sm leading-tight text-ink-600">
          {pricing ? (
            <>
              From{" "}
              <span className="block text-base font-semibold text-ink-950">
                {formatPrice(pricing.perPerson, pricing.currency)}
              </span>
            </>
          ) : (
            <span className="font-semibold text-ink-950">Price on request</span>
          )}
        </p>
        <ButtonLink href={enquiryHref} size="sm" className="px-5">
          Enquire
        </ButtonLink>
      </div>
    </div>
  );
}
