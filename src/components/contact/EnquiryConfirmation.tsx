"use client";

import { useEffect, useRef } from "react";
import type { InquiryInput } from "@/types";
import { buttonClasses, Button } from "@/components/ui/Button";
import { CheckIcon, MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { emailEnquiryLink, enquirySummary, whatsappEnquiryLink } from "@/utils/enquiryMessage";
import type { TrekOption } from "./EnquiryForm";

type Props = { enquiry: InquiryInput; treks: TrekOption[]; onEdit: () => void };

/**
 * Shown after a valid enquiry. The website can't send enquiries yet, so this
 * says so plainly and hands the details to WhatsApp or email, ready to send.
 */
export function EnquiryConfirmation({ enquiry, treks, onEdit }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div>
      <span className="flex size-12 items-center justify-center rounded-full bg-forest-100 text-forest-700">
        <CheckIcon className="size-6" strokeWidth={2} />
      </span>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-ink-950 outline-none"
      >
        Your enquiry is ready to send
      </h2>
      <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-600">
        Choose how to send it. Your details are already written into the message, so you only need
        to press send.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappEnquiryLink(enquiry, treks)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({ size: "lg" })}
        >
          <WhatsAppIcon className="size-5" />
          Send on WhatsApp
        </a>
        <a
          href={emailEnquiryLink(enquiry, treks)}
          className={buttonClasses({ variant: "outline", size: "lg" })}
        >
          <MailIcon className="size-5" />
          Send by email
        </a>
      </div>

      <dl className="mt-10 divide-y divide-sand-200 rounded-2xl bg-sand-50 px-5 ring-1 ring-sand-200">
        {enquirySummary(enquiry, treks).map(([label, value]) => (
          <div key={label} className="grid gap-1 py-3.5 text-sm sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="text-ink-600">{label}</dt>
            <dd className="whitespace-pre-line break-words font-medium text-ink-950">{value}</dd>
          </div>
        ))}
      </dl>

      <Button variant="outline" size="sm" className="mt-6" onClick={onEdit}>
        Edit enquiry
      </Button>
    </div>
  );
}
