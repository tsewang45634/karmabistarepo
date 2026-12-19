import type { InquiryInput, TrekSummary } from "@/types";
import { contactLinks, siteConfig } from "@/config/site";
import { monthNames } from "./format";

type TrekName = Pick<TrekSummary, "slug" | "name">;

/** Human-readable lines summarising an enquiry, for the confirmation view and messages. */
export function enquirySummary(input: InquiryInput, treks: TrekName[]): [string, string][] {
  const trek = treks.find((t) => t.slug === input.preferredTrek)?.name ?? "Not sure yet";
  const month = input.preferredMonth === "flexible" ? "Flexible" : monthNames[input.preferredMonth];

  const rows: [string, string][] = [
    ["Name", input.fullName.trim()],
    ["Email", input.email.trim()],
    ["Country", input.country.trim()],
  ];
  if (input.whatsapp?.trim()) rows.push(["WhatsApp", input.whatsapp.trim()]);
  rows.push(["Trek", trek], ["Preferred month", month]);
  if (input.preferredStartDate) rows.push(["Start date", input.preferredStartDate]);
  rows.push(["Travellers", String(input.travellers)]);
  if (input.message?.trim()) rows.push(["Message", input.message.trim()]);
  return rows;
}

function messageBody(input: InquiryInput, treks: TrekName[]): string {
  const lines = enquirySummary(input, treks).map(([label, value]) => `${label}: ${value}`);
  return [
    `Namaste ${siteConfig.contact.name},`,
    "",
    "I'd like to enquire about a trek.",
    "",
    ...lines,
  ].join("\n");
}

/** WhatsApp chat with Karma, with the enquiry typed in ready to send. */
export function whatsappEnquiryLink(input: InquiryInput, treks: TrekName[]): string {
  return `${contactLinks.whatsapp}?text=${encodeURIComponent(messageBody(input, treks))}`;
}

/** Email to Karma with the enquiry as the body. */
export function emailEnquiryLink(input: InquiryInput, treks: TrekName[]): string {
  const trek = treks.find((t) => t.slug === input.preferredTrek)?.name;
  const subject = trek ? `Trek enquiry: ${trek}` : "Trek enquiry";
  return `${contactLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody(input, treks))}`;
}

/** Contact page link that pre-selects a trek in the enquiry form. */
export function trekEnquiryHref(slug: string): string {
  return `/contact?trek=${encodeURIComponent(slug)}`;
}
