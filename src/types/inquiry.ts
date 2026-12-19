import type { Month } from "./content";

/** Trek slug, or "not-sure" when the traveller hasn't decided. */
export type PreferredTrek = string;

/**
 * Booking inquiry payload. Mirrors the request body a future
 * `POST /api/inquiries` endpoint (NestJS) is expected to accept.
 */
export interface InquiryInput {
  fullName: string;
  email: string;
  country: string;
  /** International format, e.g. "+44 7700 900123". */
  whatsapp?: string;
  preferredTrek: PreferredTrek;
  /** Month the traveller would like to start, or "flexible". */
  preferredMonth: Month | "flexible";
  /** ISO date string (YYYY-MM-DD), when the traveller already has a date. */
  preferredStartDate?: string;
  travellers: number;
  message?: string;
}

export type InquiryField = keyof InquiryInput;
export type InquiryFieldErrors = Partial<Record<InquiryField, string>>;

export type InquiryResult =
  | { ok: true; reference: string }
  | { ok: false; fieldErrors?: InquiryFieldErrors; message?: string };
