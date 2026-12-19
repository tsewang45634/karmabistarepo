import { testimonials } from "@/data/testimonials";
import type { Testimonial } from "@/types";

/**
 * Traveller reviews. Placeholders are never returned for display.
 * Later: GET /api/reviews (NestJS, moderated in the admin), same return type.
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials.filter((t) => !t.isPlaceholder);
}
