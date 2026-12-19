"use client";

import { useSearchParams } from "next/navigation";
import type { InquiryInput, Month } from "@/types";
import { MAX_TRAVELLERS } from "@/utils/validateInquiry";
import { EnquiryForm, type EnquiryPrefill, type TrekOption } from "./EnquiryForm";

type Props = { treks: TrekOption[]; months: Month[] };

/**
 * Reads ?trek=…&month=…&travellers=… (sent by the homepage's quick enquiry bar)
 * and pre-fills the form. Unknown or out-of-range values are ignored.
 * Must sit inside <Suspense>: the query string isn't known at build time.
 */
export function PrefilledEnquiryForm({ treks, months }: Props) {
  const params = useSearchParams();
  const initial: EnquiryPrefill = {};

  const trek = params.get("trek");
  if (trek && (trek === "not-sure" || treks.some((t) => t.slug === trek))) {
    initial.preferredTrek = trek;
  }

  const month = params.get("month");
  if (month === "flexible" || months.includes(month as Month)) {
    initial.preferredMonth = month as InquiryInput["preferredMonth"];
  }

  const travellers = Number(params.get("travellers"));
  if (Number.isInteger(travellers) && travellers >= 1 && travellers <= MAX_TRAVELLERS) {
    initial.travellers = travellers;
  }

  return <EnquiryForm treks={treks} months={months} initial={initial} />;
}
