import type { InquiryInput, InquiryResult } from "@/types";
import { validateInquiry } from "@/utils/validateInquiry";

/**
 * Submits a booking enquiry.
 *
 * FRONTEND PHASE: nothing is sent or stored. This validates the enquiry and
 * resolves locally, so the form's states can be built and tested. When the
 * NestJS backend exists, replace the body with a `POST /api/inquiries` call
 * that returns the same `InquiryResult` shape; the form needs no changes.
 */
export async function submitInquiry(input: InquiryInput): Promise<InquiryResult> {
  const fieldErrors = validateInquiry(input);
  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };
  return { ok: true, reference: "not-sent" };
}
