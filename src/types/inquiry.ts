/**
 * Booking inquiry payload. Mirrors the request body a future
 * `POST /api/inquiries` endpoint (NestJS) is expected to accept.
 */
export interface InquiryInput {
  fullName: string;
  email: string;
  country: string;
  whatsapp?: string;
  /** Trek slug, or "undecided". */
  preferredTrek: string;
  /** ISO date string (YYYY-MM-DD). */
  preferredStartDate?: string;
  travellers: number;
  message?: string;
}

export type InquiryResult =
  | { ok: true; reference: string }
  | { ok: false; fieldErrors?: Partial<Record<keyof InquiryInput, string>>; message?: string };
