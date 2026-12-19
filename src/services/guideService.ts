import { guide } from "@/data/guide";
import type { GuideProfile } from "@/types";

/**
 * Guide profile access. Later: GET /api/guide (NestJS), same return type.
 */
export async function getGuideProfile(): Promise<GuideProfile> {
  return guide;
}
