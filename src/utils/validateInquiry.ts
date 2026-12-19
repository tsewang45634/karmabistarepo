import type { InquiryFieldErrors, InquiryInput } from "@/types";

export const MAX_TRAVELLERS = 20;
export const MAX_MESSAGE_LENGTH = 2000;

// Deliberately simple: one "@", something either side, a dot in the domain.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits with optional leading "+" and spaces, dashes, dots or brackets.
const phonePattern = /^\+?[\d\s().-]{7,20}$/;
const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Validates an enquiry and returns one message per invalid field.
 * Pure and framework-free so the future NestJS API can apply the same rules.
 */
export function validateInquiry(input: InquiryInput): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};

  if (input.fullName.trim().length < 2) errors.fullName = "Enter your full name.";

  if (!input.email.trim()) errors.email = "Enter your email address.";
  else if (!emailPattern.test(input.email.trim()))
    errors.email = "Enter an email address like name@example.com.";

  if (!input.country.trim()) errors.country = "Enter the country you live in.";

  const whatsapp = input.whatsapp?.trim();
  if (whatsapp && (!phonePattern.test(whatsapp) || (whatsapp.match(/\d/g) ?? []).length < 7))
    errors.whatsapp = "Enter a number with country code, like +44 7700 900123.";

  if (!input.preferredTrek) errors.preferredTrek = "Choose a trek, or “Not sure yet”.";

  if (input.preferredStartDate && !isoDatePattern.test(input.preferredStartDate))
    errors.preferredStartDate = "Enter a valid date.";

  if (!Number.isInteger(input.travellers) || input.travellers < 1)
    errors.travellers = "Enter how many people are travelling.";
  else if (input.travellers > MAX_TRAVELLERS)
    errors.travellers = `For groups over ${MAX_TRAVELLERS}, mention the size in your message.`;

  if ((input.message?.length ?? 0) > MAX_MESSAGE_LENGTH)
    errors.message = `Keep your message under ${MAX_MESSAGE_LENGTH} characters.`;

  return errors;
}
